import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';

@Injectable()
export class SessionService {
  constructor(private prisma: PrismaService) {}

  create(createSessionDto: CreateSessionDto) {
    return this.prisma.session.create({ data: createSessionDto });
  }

  findAll() {
    return this.prisma.session.findMany();
  }

  findOne(session_id: number) {
    return this.prisma.session.findUnique({ where: { session_id } });
  }

  update(session_id: number, updateSessionDto: UpdateSessionDto) {
    return this.prisma.session.update({ where: { session_id }, data: updateSessionDto });
  }

  remove(session_id: number) {
    return this.prisma.session.delete({ where: { session_id } });
  }
}
