export class CreateUserDto {
    // Prisma model uses `user_id` (number, auto-generated) as primary key.
    // Make it optional when creating a new user.
    user_id?: number;
    name: string;
    email: string;
    phone: string;
    is_anonymous?: boolean;
    password: string;
    role?: string;
}