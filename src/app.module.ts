import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { PostsModule } from './posts/posts.module.js';
import { SearchModule } from './search/search.module.js';
import { TodoModule } from './todo/todo.module.js';
import { LikesModule } from './likes/likes.module.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { ActivityModule } from './activity/activity.module.js';
import { LeaderboardModule } from './leaderboard/leaderboard.module.js';
import { GamificationModule } from './gamification/gamification.module.js';
import { SeedModule } from './seed/seed.module.js';
import { User } from './entities/user.entity.js';
import { Badge } from './entities/badge.entity.js';
import { UserBadge } from './entities/user-badge.entity.js';
import { Post } from './entities/post.entity.js';
import { PostLike } from './entities/post-like.entity.js';
import { TodoIdea } from './entities/todo-idea.entity.js';
import { TodoIdeaLike } from './entities/todo-idea-like.entity.js';
import { Notification } from './entities/notification.entity.js';
import { Activity } from './entities/activity.entity.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME || 'devblog',
      password: process.env.DB_PASSWORD || 'devblog123',
      database: process.env.DB_DATABASE || 'devblog',
      entities: [
        User,
        Badge,
        UserBadge,
        Post,
        PostLike,
        TodoIdea,
        TodoIdeaLike,
        Notification,
        Activity,
      ],
      synchronize: true,
    }),
    AuthModule,
    PostsModule,
    SearchModule,
    TodoModule,
    LikesModule,
    NotificationsModule,
    ActivityModule,
    LeaderboardModule,
    GamificationModule,
    SeedModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
