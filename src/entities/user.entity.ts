import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Post } from './post.entity.js';
import { PostLike } from './post-like.entity.js';
import { TodoIdea } from './todo-idea.entity.js';
import { TodoIdeaLike } from './todo-idea-like.entity.js';
import { Notification } from './notification.entity.js';
import { Activity } from './activity.entity.js';
import { UserBadge } from './user-badge.entity.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  username!: string;

  @Column()
  displayName!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ default: '' })
  avatar!: string;

  @Column({ default: '' })
  bio!: string;

  @Column({ default: 0 })
  xp!: number;

  @Column({ default: 1 })
  level!: number;

  @Column({ default: 0 })
  streak!: number;

  @Column({ type: 'timestamp', nullable: true })
  lastVisit!: Date | null;

  @CreateDateColumn()
  createdAt!: Date;

  @OneToMany(() => Post, (post) => post.author)
  posts!: Post[];

  @OneToMany(() => PostLike, (like) => like.user)
  postLikes!: PostLike[];

  @OneToMany(() => TodoIdea, (idea) => idea.author)
  todoIdeas!: TodoIdea[];

  @OneToMany(() => TodoIdeaLike, (like) => like.user)
  todoIdeaLikes!: TodoIdeaLike[];

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications!: Notification[];

  @OneToMany(() => Activity, (activity) => activity.user)
  activities!: Activity[];

  @OneToMany(() => UserBadge, (ub) => ub.user)
  userBadges!: UserBadge[];
}
