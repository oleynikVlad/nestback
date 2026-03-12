import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PostLike } from '../entities/post-like.entity.js';
import { Post } from '../entities/post.entity.js';
import { PaginatedResponse } from '../common/interfaces/pagination.interface.js';
import { PostResponse } from '../common/interfaces/post-response.interface.js';

@Injectable()
export class LikesService {
  constructor(
    @InjectRepository(PostLike)
    private readonly postLikeRepository: Repository<PostLike>,
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

  async getLikedPosts(
    userId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedResponse<PostResponse>> {
    const [likes, total] = await this.postLikeRepository.findAndCount({
      where: { userId },
      relations: ['post', 'post.author'],
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    const data: PostResponse[] = likes
      .filter((like) => like.post)
      .map((like) => ({
        id: like.post.id,
        slug: like.post.slug,
        title: like.post.title,
        preview: like.post.preview,
        content: like.post.content,
        coverImage: like.post.coverImage,
        author: {
          id: like.post.author.id,
          username: like.post.author.username,
          displayName: like.post.author.displayName,
          avatar: like.post.author.avatar,
        },
        category: like.post.category,
        tags: like.post.tags,
        readingTime: like.post.readingTime,
        likes: like.post.likes,
        views: like.post.views,
        liked: true,
        publishedAt: like.post.publishedAt.toISOString(),
        createdAt: like.post.createdAt.toISOString(),
        updatedAt: like.post.updatedAt.toISOString(),
      }));

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}
