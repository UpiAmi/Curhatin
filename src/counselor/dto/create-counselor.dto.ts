import { IsInt, IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateCounselorDto {
    @IsInt()
    user_id: number;

    @IsString()
    license_number: string;

    @IsString()
    specialization: string;

    @IsString()
    bio: string;

    @IsOptional()
    @IsNumber()
    rating_avg?: number;

    @IsString()
    availability_status: string;
}
