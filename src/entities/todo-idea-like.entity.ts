import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  Unique,
} from 'typeorm';
import { User } from './user.entity.js';
import { TodoIdea } from './todo-idea.entity.js';

@Entity('todo_idea_likes')
@Unique(['userId', 'todoIdeaId'])
export class TodoIdeaLike {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  todoIdeaId!: string;

  @ManyToOne(() => User, (user) => user.todoIdeaLikes, { onDelete: 'CASCADE' })
  user!: User;

  @ManyToOne(() => TodoIdea, (idea) => idea.todoIdeaLikes, {
    onDelete: 'CASCADE',
  })
  todoIdea!: TodoIdea;

  @CreateDateColumn()
  createdAt!: Date;
}
