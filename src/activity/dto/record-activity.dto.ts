import { IsString, IsNotEmpty, IsIn } from 'class-validator';

export class RecordActivityDto {
  @IsString()
  @IsNotEmpty()
  @IsIn(['read_post', 'like_post', 'like_idea', 'daily_visit'])
  type!: string;

  @IsString()
  @IsNotEmpty()
  entityId!: string;
}
