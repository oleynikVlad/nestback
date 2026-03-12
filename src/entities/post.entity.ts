import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { User } from './user.entity.js';
import { PostLike } from './post-like.entity.js';

@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  slug!: string;

  @Column()
  title!: string;

  @Column({ type: 'text' })
  preview!: string;

  @Column({ type: 'text' })
  content!: string;

  @Column({ default: '' })
  coverImage!: string;

  @Column()
  category!: string;

  @Column('text', { array: true, default: '{}' })
  tags!: string[];

  @Column({ default: 0 })
  readingTime!: number;

  @Column({ default: 0 })
  likes!: number;

  @Column({ default: 0 })
  views!: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  publishedAt!: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column()
  authorId!: string;

  @ManyToOne(() => User, (user) => user.posts, { onDelete: 'CASCADE' })
  author!: User;

  @OneToMany(() => PostLike, (like) => like.post)
  postLikes!: PostLike[];
}
