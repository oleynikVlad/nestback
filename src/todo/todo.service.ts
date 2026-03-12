import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TodoIdea } from '../entities/todo-idea.entity.js';
import { TodoIdeaLike } from '../entities/todo-idea-like.entity.js';
import { PaginatedResponse } from '../common/interfaces/pagination.interface.js';
import { TodoIdeaResponse } from '../common/interfaces/todo-idea-response.interface.js';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(TodoIdea)
    private readonly todoIdeaRepository: Repository<TodoIdea>,
    @InjectRepository(TodoIdeaLike)
    private readonly todoIdeaLikeRepository: Repository<TodoIdeaLike>,
  ) {}

  async getTodoIdeas(
    page: number,
    limit: number,
    sort: string,
    category?: string,
    userId?: string,
  ): Promise<PaginatedResponse<TodoIdeaResponse>> {
    const qb = this.todoIdeaRepository
      .createQueryBuilder('idea')
      .leftJoinAndSelect('idea.author', 'author');

    if (category) {
      qb.andWhere('idea.category = :category', { category });
    }

    switch (sort) {
      case 'recent':
        qb.orderBy('idea.createdAt', 'DESC');
        break;
      default:
        qb.orderBy('idea.likes', 'DESC');
    }

    const total = await qb.getCount();
    const ideas = await qb
      .skip((page - 1) * limit)
      .take(limit)
      .getMany();

    const data = await Promise.all(
      ideas.map((idea) => this.toResponse(idea, userId)),
    );

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async likeTodoIdea(
    ideaId: string,
    userId: string,
  ): Promise<{ likes: number; liked: boolean }> {
    const idea = await this.todoIdeaRepository.findOne({
      where: { id: ideaId },
    });
    if (!idea) {
      throw new NotFoundException('Idea not found');
    }

    const existingLike = await this.todoIdeaLikeRepository.findOne({
      where: { todoIdeaId: ideaId, userId },
    });

    if (existingLike) {
      await this.todoIdeaLikeRepository.remove(existingLike);
      idea.likes = Math.max(0, idea.likes - 1);
      await this.todoIdeaRepository.save(idea);
      return { likes: idea.likes, liked: false };
    } else {
      const like = this.todoIdeaLikeRepository.create({
        todoIdeaId: ideaId,
        userId,
      });
      await this.todoIdeaLikeRepository.save(like);
      idea.likes += 1;
      await this.todoIdeaRepository.save(idea);
      return { likes: idea.likes, liked: true };
    }
  }

  private async toResponse(
    idea: TodoIdea,
    userId?: string,
  ): Promise<TodoIdeaResponse> {
    let liked = false;
    if (userId) {
      const like = await this.todoIdeaLikeRepository.findOne({
        where: { todoIdeaId: idea.id, userId },
      });
      liked = !!like;
    }

    return {
      id: idea.id,
      title: idea.title,
      description: idea.description,
      author: {
        id: idea.author.id,
        username: idea.author.username,
        displayName: idea.author.displayName,
        avatar: idea.author.avatar,
      },
      likes: idea.likes,
      liked,
      category: idea.category,
      createdAt: idea.createdAt.toISOString(),
    };
  }
}
