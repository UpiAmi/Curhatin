import { IsInt, IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateCounselerNoteDto {
    @IsInt()
    counselor_id: number;

    @IsInt()
    session_id: number;

    @IsString()
    note_text: string;

    @IsOptional()
    @IsBoolean()
    private_flag?: boolean;
}
