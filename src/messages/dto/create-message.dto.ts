import { IsInt, IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateMessageDto {
    @IsInt()
    session_id: number;

    @IsInt()
    sender_user_id: number;

    @IsString()
    content: string;

    @IsOptional()
    @IsBoolean()
    encrypted_flag?: boolean;
}
