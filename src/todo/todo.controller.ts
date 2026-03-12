import { Controller, Get, Post, Param, Query, UseGuards } from '@nestjs/common';
import { TodoService } from './todo.service.js';
import { GetTodoDto } from './dto/get-todo.dto.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { OptionalAuthGuard } from '../common/guards/optional-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Get()
  @UseGuards(OptionalAuthGuard)
  async getTodoIdeas(
    @Query() query: GetTodoDto,
    @CurrentUser() user?: { id: string; username: string },
  ) {
    return this.todoService.getTodoIdeas(
      query.page,
      query.limit,
      query.sort,
      query.category,
      user?.id,
    );
  }

  @Post(':id/like')
  @UseGuards(JwtAuthGuard)
  async likeTodoIdea(
    @Param('id') id: string,
    @CurrentUser() user: { id: string; username: string },
  ) {
    return this.todoService.likeTodoIdea(id, user.id);
  }
}
