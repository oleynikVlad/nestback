import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { LikesService } from './likes.service.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';

@Controller('likes')
export class LikesController {
  constructor(private readonly likesService: LikesService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async getLikedPosts(
    @Query() query: PaginationDto,
    @CurrentUser() user: { id: string; username: string },
  ) {
    return this.likesService.getLikedPosts(user.id, query.page, query.limit);
  }
}
