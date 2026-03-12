import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { SearchService } from './search.service.js';
import { SearchDto } from './dto/search.dto.js';
import { OptionalAuthGuard } from '../common/guards/optional-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  @UseGuards(OptionalAuthGuard)
  async search(
    @Query() searchDto: SearchDto,
    @CurrentUser() user?: { id: string; username: string },
  ) {
    return this.searchService.search(searchDto, user?.id);
  }
}
