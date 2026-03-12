import { IsOptional, IsString, IsInt, Min, IsNumber } from 'class-validator';

export class SearchDto {
  @IsOptional()
  @IsString()
  query?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  page: number = 1;

  @IsOptional()
  @IsInt()
  @Min(1)
  limit: number = 12;

  @IsOptional()
  @IsString()
  sort: string = 'recent';

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  readingTimeMin?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  readingTimeMax?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  minLikes?: number;

  @IsOptional()
  @IsString()
  author?: string;

  @IsOptional()
  @IsString()
  dateFrom?: string;

  @IsOptional()
  @IsString()
  dateTo?: string;
}
