import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  Unique,
} from 'typeorm';
import { User } from './user.entity.js';

@Entity('activities')
@Unique(['userId', 'type', 'entityId'])
export class Activity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  type!: string;

  @Column()
  entityId!: string;

  @Column({ default: 0 })
  xp!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => User, (user) => user.activities, { onDelete: 'CASCADE' })
  user!: User;
}
