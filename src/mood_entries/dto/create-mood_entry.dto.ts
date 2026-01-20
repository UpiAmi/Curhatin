import { IsInt, Min, Max,} from 'class-validator';

export class CreateMoodEntryDto {
 @IsInt()
 user_id: number;

  @IsInt()
  @Min(1)
  @Max(10) // adjust range based on your mood scale
  mood: number;
}
