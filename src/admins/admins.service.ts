import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';

@Injectable()
export class AdminsService {
  constructor(private prisma: PrismaService) {}

  create(createAdminDto: CreateAdminDto) {
    return this.prisma.admins.create({ data: createAdminDto });
  }

  findAll() {
    return this.prisma.admins.findMany();
  }

  findOne(admin_id: number) {
    return this.prisma.admins.findUnique({ where: { admin_id } });
  }

  update(admin_id: number, updateAdminDto: UpdateAdminDto) {
    return this.prisma.admins.update({ where: { admin_id }, data: updateAdminDto });
  }

  remove(admin_id: number) {
    return this.prisma.admins.delete({ where: { admin_id } });
  }
}
