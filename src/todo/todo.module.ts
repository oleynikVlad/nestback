import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoService } from './todo.service.js';
import { TodoController } from './todo.controller.js';
import { TodoIdea } from '../entities/todo-idea.entity.js';
import { TodoIdeaLike } from '../entities/todo-idea-like.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([TodoIdea, TodoIdeaLike])],
  controllers: [TodoController],
  providers: [TodoService],
})
export class TodoModule {}
