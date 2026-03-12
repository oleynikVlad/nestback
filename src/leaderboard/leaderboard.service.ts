import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity.js';

@Injectable()
export class LeaderboardService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getLeaderboard(): Promise<
    {
      id: string;
      username: string;
      displayName: string;
      avatar: string;
      xp: number;
      level: number;
    }[]
  > {
    const users = await this.userRepository.find({
      order: { xp: 'DESC' },
      take: 20,
    });

    return users.map((user) => ({
      id: user.id,
      username: user.username,
      displayName: user.displayName,
      avatar: user.avatar,
      xp: user.xp,
      level: user.level,
    }));
  }
}
