import { IsInt, IsString, IsOptional } from 'class-validator';

export class CreateRatingDto {
    @IsInt()
    session_id: number;

    @IsInt()
    user_id: number;

    @IsInt()
    counselor_id: number;

    @IsInt()
    score: number;

    @IsOptional()
    @IsString()
    review?: string;
}
