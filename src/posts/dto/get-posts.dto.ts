import { IsOptional, IsString, IsInt, Min } from 'class-validator';

export class GetPostsDto {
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
  'filters[category]'?: string;

  @IsOptional()
  @IsString()
  'filters[query]'?: string;
}
