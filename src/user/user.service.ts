import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateUserDto) {
    return this.prisma.user.create({ data });
  }

  findAll() {
    return this.prisma.user.findMany();
  }

  findOne(user_id: number) {
    return this.prisma.user.findUnique({ where: { user_id } });
  }

  update(user_id: number, data: UpdateUserDto) {
    return this.prisma.user.update({ where: { user_id }, data });
  }

  remove(user_id: number) {
    return this.prisma.user.delete({ where: { user_id } });
  }
}