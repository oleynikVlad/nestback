import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  Unique,
} from 'typeorm';
import { User } from './user.entity.js';
import { Badge } from './badge.entity.js';

@Entity('user_badges')
@Unique(['userId', 'badgeId'])
export class UserBadge {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  badgeId!: string;

  @ManyToOne(() => User, (user) => user.userBadges, { onDelete: 'CASCADE' })
  user!: User;

  @ManyToOne(() => Badge, (badge) => badge.userBadges, { onDelete: 'CASCADE' })
  badge!: Badge;

  @CreateDateColumn()
  earnedAt!: Date;
}
