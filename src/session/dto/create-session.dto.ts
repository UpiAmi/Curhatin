import { IsInt, IsString, IsDateString, IsOptional } from 'class-validator';

export class CreateSessionDto {
    @IsInt()
    user_id: number;

    @IsInt()
    counselor_id: number;

    @IsString()
    type: string;

    @IsDateString()
    scheduled_at: string;

    @IsOptional()
    @IsDateString()
    started_at?: string;

    @IsOptional()
    @IsDateString()
    ended_at?: string;

    @IsString()
    status: string;
}
