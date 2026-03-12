import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { UserBadge } from './user-badge.entity.js';

@Entity('badges')
export class Badge {
  @PrimaryColumn()
  id!: string;

  @Column()
  name!: string;

  @Column()
  description!: string;

  @Column()
  icon!: string;

  @OneToMany(() => UserBadge, (ub) => ub.badge)
  userBadges!: UserBadge[];
}
