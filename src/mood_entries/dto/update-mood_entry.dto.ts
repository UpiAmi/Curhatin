import { PartialType } from '@nestjs/mapped-types';
import { CreateMoodEntryDto } from './create-mood_entry.dto';
import { IsInt, Min, Max, IsOptional } from 'class-validator';

export class UpdateMoodEntryDto extends PartialType(CreateMoodEntryDto) {

@IsOptional()
  @IsInt()
  @Min(1)
  @Max(10)
  mood?: number;
}