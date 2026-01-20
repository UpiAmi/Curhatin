import { IsInt, IsString, IsOptional } from 'class-validator';

export class CreateVideoCallDto {
    @IsInt()
    session_id: number;

    @IsString()
    meeting_link: string;

    @IsInt()
    duration: number;

    @IsOptional()
    @IsString()
    recording_url?: string;

    @IsOptional()
    @IsString()
    quality_notes?: string;
}
