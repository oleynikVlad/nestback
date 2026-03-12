import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity.js';
import { PostLike } from '../entities/post-like.entity.js';
import { PaginatedResponse } from '../common/interfaces/pagination.interface.js';
import { PostResponse } from '../common/interfaces/post-response.interface.js';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

function computeReadingTime(content: string): number {
  const wordCount = content.split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
    @InjectRepository(PostLike)
    private readonly postLikeRepository: Repository<PostLike>,
  ) {}

  async getPosts(
    page: number,
    limit: number,
    sort: string,
    category?: string,
    query?: string,
    userId?: string,
  ): Promise<PaginatedResponse<PostResponse>> {
    const qb = this.postRepository
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author');

    if (category) {
      qb.andWhere('post.category = :category', { category });
    }

    if (query) {
      qb.andWhere(
        '(LOWER(post.title) LIKE LOWER(:query) OR LOWER(post.preview) LIKE LOWER(:query) OR :queryTag = ANY(post.tags))',
        { query: `%${query}%`, queryTag: query.toLowerCase() },
      );
    }

    switch (sort) {
      case 'popular':
        qb.orderBy('post.views', 'DESC');
        break;
      case 'liked':
        qb.orderBy('post.likes', 'DESC');
        break;
      default:
        qb.orderBy('post.publishedAt', 'DESC');
    }

    const total = await qb.getCount();
    const posts = await qb
      .skip((page - 1) * limit)
      .take(limit)
      .getMany();

    const data = await Promise.all(
      posts.map((post) => this.toPostResponse(post, userId)),
    );

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getTrendingPosts(userId?: string): Promise<PostResponse[]> {
    const posts = await this.postRepository.find({
      relations: ['author'],
      order: { views: 'DESC' },
      take: 6,
    });
    return Promise.all(posts.map((p) => this.toPostResponse(p, userId)));
  }

  async getLatestPosts(userId?: string): Promise<PostResponse[]> {
    const posts = await this.postRepository.find({
      relations: ['author'],
      order: { publishedAt: 'DESC' },
      take: 6,
    });
    return Promise.all(posts.map((p) => this.toPostResponse(p, userId)));
  }

  async getRecommendedPosts(userId?: string): Promise<PostResponse[]> {
    const posts = await this.postRepository.find({
      relations: ['author'],
      order: { likes: 'DESC' },
      take: 6,
    });
    return Promise.all(posts.map((p) => this.toPostResponse(p, userId)));
  }

  async getPostBySlug(slug: string, userId?: string): Promise<PostResponse> {
    const post = await this.postRepository.findOne({
      where: { slug },
      relations: ['author'],
    });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return this.toPostResponse(post, userId);
  }

  async getRelatedPosts(
    postId: string,
    userId?: string,
  ): Promise<PostResponse[]> {
    const post = await this.postRepository.findOne({ where: { id: postId } });
    if (!post) {
      return [];
    }

    const qb = this.postRepository
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author')
      .where('post.id != :postId', { postId })
      .andWhere('(post.category = :category OR post.tags && :tags)', {
        category: post.category,
        tags: post.tags,
      })
      .orderBy('post.publishedAt', 'DESC')
      .take(3);

    const related = await qb.getMany();
    return Promise.all(related.map((p) => this.toPostResponse(p, userId)));
  }

  async createPost(
    data: {
      title: string;
      preview: string;
      content: string;
      coverImage?: string;
      category: string;
      tags: string[];
    },
    authorId: string,
  ): Promise<PostResponse> {
    const baseSlug = slugify(data.title);
    const timestamp = Date.now();
    const slug = `${baseSlug}-${timestamp}`;

    const post = this.postRepository.create({
      ...data,
      slug,
      coverImage:
        data.coverImage ||
        'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
      readingTime: computeReadingTime(data.content),
      authorId,
      publishedAt: new Date(),
    });

    const saved = await this.postRepository.save(post);
    const full = await this.postRepository.findOne({
      where: { id: saved.id },
      relations: ['author'],
    });
    return this.toPostResponse(full!, authorId);
  }

  async likePost(
    postId: string,
    userId: string,
  ): Promise<{ likes: number; liked: boolean }> {
    const post = await this.postRepository.findOne({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }

    const existingLike = await this.postLikeRepository.findOne({
      where: { postId, userId },
    });

    if (existingLike) {
      await this.postLikeRepository.remove(existingLike);
      post.likes = Math.max(0, post.likes - 1);
      await this.postRepository.save(post);
      return { likes: post.likes, liked: false };
    } else {
      const like = this.postLikeRepository.create({ postId, userId });
      await this.postLikeRepository.save(like);
      post.likes += 1;
      await this.postRepository.save(post);
      return { likes: post.likes, liked: true };
    }
  }

  async viewPost(postId: string): Promise<{ views: number }> {
    const post = await this.postRepository.findOne({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    post.views += 1;
    await this.postRepository.save(post);
    return { views: post.views };
  }

  private async toPostResponse(
    post: Post,
    userId?: string,
  ): Promise<PostResponse> {
    let liked = false;
    if (userId) {
      const like = await this.postLikeRepository.findOne({
        where: { postId: post.id, userId },
      });
      liked = !!like;
    }

    return {
      id: post.id,
      slug: post.slug,
      title: post.title,
      preview: post.preview,
      content: post.content,
      coverImage: post.coverImage,
      author: {
        id: post.author.id,
        username: post.author.username,
        displayName: post.author.displayName,
        avatar: post.author.avatar,
      },
      category: post.category,
      tags: post.tags,
      readingTime: post.readingTime,
      likes: post.likes,
      views: post.views,
      liked,
      publishedAt: post.publishedAt.toISOString(),
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString(),
    };
  }
}
