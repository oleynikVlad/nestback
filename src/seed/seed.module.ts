import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service.js';
import { User } from '../entities/user.entity.js';
import { Badge } from '../entities/badge.entity.js';
import { Post } from '../entities/post.entity.js';
import { TodoIdea } from '../entities/todo-idea.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([User, Badge, Post, TodoIdea])],
  providers: [SeedService],
})
export class SeedModule {}
