import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity.js';
import { PostLike } from '../entities/post-like.entity.js';
import { PaginatedResponse } from '../common/interfaces/pagination.interface.js';
import { PostResponse } from '../common/interfaces/post-response.interface.js';

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
    @InjectRepository(PostLike)
    private readonly postLikeRepository: Repository<PostLike>,
  ) {}

  async search(
    params: {
      query?: string;
      page: number;
      limit: number;
      sort: string;
      category?: string;
      readingTimeMin?: number;
      readingTimeMax?: number;
      minLikes?: number;
      author?: string;
      dateFrom?: string;
      dateTo?: string;
    },
    userId?: string,
  ): Promise<PaginatedResponse<PostResponse>> {
    const qb = this.postRepository
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author');

    if (params.query) {
      qb.andWhere(
        '(LOWER(post.title) LIKE LOWER(:query) OR LOWER(post.preview) LIKE LOWER(:query) OR :queryTag = ANY(post.tags))',
        { query: `%${params.query}%`, queryTag: params.query.toLowerCase() },
      );
    }

    if (params.category) {
      qb.andWhere('post.category = :category', { category: params.category });
    }

    if (params.readingTimeMin !== undefined) {
      qb.andWhere('post.readingTime >= :readingTimeMin', {
        readingTimeMin: params.readingTimeMin,
      });
    }

    if (params.readingTimeMax !== undefined) {
      qb.andWhere('post.readingTime <= :readingTimeMax', {
        readingTimeMax: params.readingTimeMax,
      });
    }

    if (params.minLikes !== undefined) {
      qb.andWhere('post.likes >= :minLikes', { minLikes: params.minLikes });
    }

    if (params.author) {
      qb.andWhere('author.username = :author', { author: params.author });
    }

    if (params.dateFrom) {
      qb.andWhere('post.publishedAt >= :dateFrom', {
        dateFrom: params.dateFrom,
      });
    }

    if (params.dateTo) {
      qb.andWhere('post.publishedAt <= :dateTo', { dateTo: params.dateTo });
    }

    switch (params.sort) {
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
      .skip((params.page - 1) * params.limit)
      .take(params.limit)
      .getMany();

    const data = await Promise.all(
      posts.map((post) => this.toPostResponse(post, userId)),
    );

    return {
      data,
      total,
      page: params.page,
      limit: params.limit,
      totalPages: Math.ceil(total / params.limit),
    };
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
