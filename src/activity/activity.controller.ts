import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { GamificationService } from '../gamification/gamification.service.js';
import { RecordActivityDto } from './dto/record-activity.dto.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';

@Controller('activity')
export class ActivityController {
  constructor(private readonly gamificationService: GamificationService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async recordActivity(
    @Body() dto: RecordActivityDto,
    @CurrentUser() user: { id: string; username: string },
  ) {
    return this.gamificationService.recordActivity(
      user.id,
      dto.type,
      dto.entityId,
    );
  }
}
