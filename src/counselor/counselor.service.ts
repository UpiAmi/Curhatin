import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCounselorDto } from './dto/create-counselor.dto';
import { UpdateCounselorDto } from './dto/update-counselor.dto';

@Injectable()
export class CounselorService {
  constructor(private prisma: PrismaService) {}

  create(createCounselorDto: CreateCounselorDto) {
    return this.prisma.counselor.create({ data: createCounselorDto });
  }

  findAll() {
    return this.prisma.counselor.findMany();
  }

  findOne(counselor_id: number) {
    return this.prisma.counselor.findUnique({ where: { counselor_id } });
  }

  update(counselor_id: number, updateCounselorDto: UpdateCounselorDto) {
    return this.prisma.counselor.update({ where: { counselor_id }, data: updateCounselorDto });
  }

  remove(counselor_id: number) {
    return this.prisma.counselor.delete({ where: { counselor_id } });
  }
}
