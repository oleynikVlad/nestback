import {
  Controller,
  Get,
  Post as HttpPost,
  Param,
  Query,
  Body,
  UseGuards,
} from '@nestjs/common';
import { PostsService } from './posts.service.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { GetPostsDto } from './dto/get-posts.dto.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { OptionalAuthGuard } from '../common/guards/optional-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  @UseGuards(OptionalAuthGuard)
  async getPosts(
    @Query() query: GetPostsDto,
    @CurrentUser() user?: { id: string; username: string },
  ) {
    return this.postsService.getPosts(
      query.page,
      query.limit,
      query.sort,
      query['filters[category]'],
      query['filters[query]'],
      user?.id,
    );
  }

  @Get('trending')
  @UseGuards(OptionalAuthGuard)
  async getTrendingPosts(
    @CurrentUser() user?: { id: string; username: string },
  ) {
    return this.postsService.getTrendingPosts(user?.id);
  }

  @Get('latest')
  @UseGuards(OptionalAuthGuard)
  async getLatestPosts(@CurrentUser() user?: { id: string; username: string }) {
    return this.postsService.getLatestPosts(user?.id);
  }

  @Get('recommended')
  @UseGuards(OptionalAuthGuard)
  async getRecommendedPosts(
    @CurrentUser() user?: { id: string; username: string },
  ) {
    return this.postsService.getRecommendedPosts(user?.id);
  }

  @Get(':slug')
  @UseGuards(OptionalAuthGuard)
  async getPostBySlug(
    @Param('slug') slug: string,
    @CurrentUser() user?: { id: string; username: string },
  ) {
    return this.postsService.getPostBySlug(slug, user?.id);
  }

  @Get(':id/related')
  @UseGuards(OptionalAuthGuard)
  async getRelatedPosts(
    @Param('id') id: string,
    @CurrentUser() user?: { id: string; username: string },
  ) {
    return this.postsService.getRelatedPosts(id, user?.id);
  }

  @HttpPost()
  @UseGuards(JwtAuthGuard)
  async createPost(
    @Body() createPostDto: CreatePostDto,
    @CurrentUser() user: { id: string; username: string },
  ) {
    return this.postsService.createPost(createPostDto, user.id);
  }

  @HttpPost(':id/like')
  @UseGuards(JwtAuthGuard)
  async likePost(
    @Param('id') id: string,
    @CurrentUser() user: { id: string; username: string },
  ) {
    return this.postsService.likePost(id, user.id);
  }

  @HttpPost(':id/view')
  async viewPost(@Param('id') id: string) {
    return this.postsService.viewPost(id);
  }
}
