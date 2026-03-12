import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LikesService } from './likes.service.js';
import { LikesController } from './likes.controller.js';
import { PostLike } from '../entities/post-like.entity.js';
import { Post } from '../entities/post.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([PostLike, Post])],
  controllers: [LikesController],
  providers: [LikesService],
})
export class LikesModule {}
