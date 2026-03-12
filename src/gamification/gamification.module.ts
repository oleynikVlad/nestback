import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GamificationService } from './gamification.service.js';
import { User } from '../entities/user.entity.js';
import { Activity } from '../entities/activity.entity.js';
import { UserBadge } from '../entities/user-badge.entity.js';
import { Badge } from '../entities/badge.entity.js';
import { Post } from '../entities/post.entity.js';
import { PostLike } from '../entities/post-like.entity.js';
import { TodoIdeaLike } from '../entities/todo-idea-like.entity.js';
import { NotificationsModule } from '../notifications/notifications.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Activity,
      UserBadge,
      Badge,
      Post,
      PostLike,
      TodoIdeaLike,
    ]),
    NotificationsModule,
  ],
  providers: [GamificationService],
  exports: [GamificationService],
})
export class GamificationModule {}
