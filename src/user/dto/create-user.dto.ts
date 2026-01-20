import { IsString, IsEmail, IsOptional, IsBoolean, Length } from 'class-validator';

export class CreateUserDto {
    // Prisma model uses `user_id` (number, auto-generated) as primary key.
    // Make it optional when creating a new user.
    

    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    phone: string;

    @IsOptional()
    @IsBoolean()
    is_anonymous?: boolean;

    @IsString()
    @Length(6, 128)
    password: string;

    // `role` removed: not present in Prisma `User` model; if you want persistent roles,
    // add a `role` field to the Prisma `User` model and run a migration.
}