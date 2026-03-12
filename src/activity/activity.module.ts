import { Module } from '@nestjs/common';
import { ActivityController } from './activity.controller.js';
import { GamificationModule } from '../gamification/gamification.module.js';

@Module({
  imports: [GamificationModule],
  controllers: [ActivityController],
})
export class ActivityModule {}
