import { IsInt, IsString } from 'class-validator';

export class CreateAdminDto {
    @IsInt()
    user_id: number;

    @IsString()
    permission: string;
}
