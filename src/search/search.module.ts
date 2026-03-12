import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SearchService } from './search.service.js';
import { SearchController } from './search.controller.js';
import { Post } from '../entities/post.entity.js';
import { PostLike } from '../entities/post-like.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Post, PostLike])],
  controllers: [SearchController],
  providers: [SearchService],
})
export class SearchModule {}
