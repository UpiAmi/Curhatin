import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from '../user/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(createUserDto: CreateUserDto) {
    // Check if email already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new BadRequestException('Email sudah terdaftar');
    }

    // Check if phone already exists
    const existingPhone = await this.prisma.user.findUnique({
      where: { phone: createUserDto.phone },
    });

    if (existingPhone) {
      throw new BadRequestException('Nomor telepon sudah terdaftar');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    // Create user
    const user = await this.prisma.user.create({
      data: {
        name: createUserDto.name,
        email: createUserDto.email,
        phone: createUserDto.phone,
        password: hashedPassword,
        is_anonymous: createUserDto.is_anonymous || false,
      },
    });

    // Generate JWT token
    const token = this.jwtService.sign({
      sub: user.user_id,
      email: user.email,
    });

    return {
      user_id: user.user_id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      token,
      message: 'User berhasil didaftarkan',
    };
  }

  async login(email: string, password: string) {
    // Find user by email
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Email atau password salah');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Email atau password salah');
    }

    // Generate JWT token
    const token = this.jwtService.sign({
      sub: user.user_id,
      email: user.email,
    });

    return {
      user_id: user.user_id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      token,
      message: 'Login berhasil',
    };
  }

  async validateUser(userId: number) {
    return this.prisma.user.findUnique({
      where: { user_id: userId },
      select: {
        user_id: true,
        name: true,
        email: true,
        phone: true,
        is_anonymous: true,
      },
    });
  }
}
