import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { User } from './user.entity.js';
import { TodoIdeaLike } from './todo-idea-like.entity.js';

@Entity('todo_ideas')
export class TodoIdea {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  @Column({ type: 'text' })
  description!: string;

  @Column()
  category!: string;

  @Column({ default: 0 })
  likes!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @Column()
  authorId!: string;

  @ManyToOne(() => User, (user) => user.todoIdeas, { onDelete: 'CASCADE' })
  author!: User;

  @OneToMany(() => TodoIdeaLike, (like) => like.todoIdea)
  todoIdeaLikes!: TodoIdeaLike[];
}
