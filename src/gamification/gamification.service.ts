import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity.js';
import { Activity } from '../entities/activity.entity.js';
import { UserBadge } from '../entities/user-badge.entity.js';
import { Badge } from '../entities/badge.entity.js';
import { Post } from '../entities/post.entity.js';
import { PostLike } from '../entities/post-like.entity.js';
import { TodoIdeaLike } from '../entities/todo-idea-like.entity.js';
import { NotificationsService } from '../notifications/notifications.service.js';
import {
  XP_REWARDS,
  LEVEL_THRESHOLDS,
  BADGE_DEFINITIONS,
  BadgeStats,
} from './constants.js';

@Injectable()
export class GamificationService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Activity)
    private readonly activityRepository: Repository<Activity>,
    @InjectRepository(UserBadge)
    private readonly userBadgeRepository: Repository<UserBadge>,
    @InjectRepository(Badge)
    private readonly badgeRepository: Repository<Badge>,
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
    @InjectRepository(PostLike)
    private readonly postLikeRepository: Repository<PostLike>,
    @InjectRepository(TodoIdeaLike)
    private readonly todoIdeaLikeRepository: Repository<TodoIdeaLike>,
    private readonly notificationsService: NotificationsService,
  ) {}

  async recordActivity(
    userId: string,
    type: string,
    entityId: string,
  ): Promise<{ xp: number; totalXp: number; level: number }> {
    const existing = await this.activityRepository.findOne({
      where: { userId, type, entityId },
    });

    if (existing) {
      const user = await this.userRepository.findOneOrFail({
        where: { id: userId },
      });
      return { xp: 0, totalXp: user.xp, level: user.level };
    }

    const xpReward = XP_REWARDS[type] || 0;

    const activity = this.activityRepository.create({
      userId,
      type,
      entityId,
      xp: xpReward,
    });
    await this.activityRepository.save(activity);

    const user = await this.userRepository.findOneOrFail({
      where: { id: userId },
    });

    user.xp += xpReward;
    user.level = this.calculateLevel(user.xp);

    if (type === 'daily_visit') {
      this.updateStreak(user);
    }

    await this.userRepository.save(user);

    await this.checkAndAwardBadges(user);

    if (xpReward > 0) {
      await this.notificationsService.createNotification(
        userId,
        'xp',
        'XP Earned!',
        `You earned ${xpReward} XP for ${type.replace(/_/g, ' ')}`,
      );
    }

    return { xp: xpReward, totalXp: user.xp, level: user.level };
  }

  private calculateLevel(xp: number): number {
    let level = 1;
    for (const threshold of LEVEL_THRESHOLDS) {
      if (xp >= threshold.minXp) {
        level = threshold.level;
      }
    }
    return level;
  }

  private updateStreak(user: User): void {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (user.lastVisit) {
      const lastVisitDate = new Date(user.lastVisit);
      const lastVisitDay = new Date(
        lastVisitDate.getFullYear(),
        lastVisitDate.getMonth(),
        lastVisitDate.getDate(),
      );
      const diffDays = Math.floor(
        (today.getTime() - lastVisitDay.getTime()) / (1000 * 60 * 60 * 24),
      );

      if (diffDays === 1) {
        user.streak += 1;
      } else if (diffDays > 1) {
        user.streak = 1;
      }
    } else {
      user.streak = 1;
    }

    user.lastVisit = now;
  }

  private async checkAndAwardBadges(user: User): Promise<void> {
    const stats = await this.getUserStats(user.id);

    const existingBadges = await this.userBadgeRepository.find({
      where: { userId: user.id },
    });
    const existingBadgeIds = new Set(existingBadges.map((ub) => ub.badgeId));

    for (const definition of BADGE_DEFINITIONS) {
      if (!existingBadgeIds.has(definition.id) && definition.condition(stats)) {
        const badge = await this.badgeRepository.findOne({
          where: { id: definition.id },
        });
        if (badge) {
          const userBadge = this.userBadgeRepository.create({
            userId: user.id,
            badgeId: badge.id,
          });
          await this.userBadgeRepository.save(userBadge);

          await this.notificationsService.createNotification(
            user.id,
            'badge',
            'New Badge!',
            `You earned the "${badge.name}" badge: ${badge.description}`,
          );
        }
      }
    }
  }

  private async getUserStats(userId: string): Promise<BadgeStats> {
    const articlesRead = await this.activityRepository.count({
      where: { userId, type: 'read_post' },
    });

    const postLikesGiven = await this.postLikeRepository.count({
      where: { userId },
    });
    const ideaLikesGiven = await this.todoIdeaLikeRepository.count({
      where: { userId },
    });

    const postsCreated = await this.postRepository.count({
      where: { authorId: userId },
    });

    const user = await this.userRepository.findOneOrFail({
      where: { id: userId },
    });

    return {
      articlesRead,
      likesGiven: postLikesGiven + ideaLikesGiven,
      streak: user.streak,
      postsCreated,
    };
  }
}
