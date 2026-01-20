import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCounselerNoteDto } from './dto/create-counseler-note.dto';
import { UpdateCounselerNoteDto } from './dto/update-counseler-note.dto';

@Injectable()
export class CounselerNotesService {
  constructor(private prisma: PrismaService) {}

  create(createCounselerNoteDto: CreateCounselerNoteDto) {
    return this.prisma.counselor_notes.create({ data: createCounselerNoteDto });
  }

  findAll() {
    return this.prisma.counselor_notes.findMany();
  }

  findOne(note_id: number) {
    return this.prisma.counselor_notes.findUnique({ where: { note_id } });
  }

  update(note_id: number, updateCounselerNoteDto: UpdateCounselerNoteDto) {
    return this.prisma.counselor_notes.update({ where: { note_id }, data: updateCounselerNoteDto });
  }

  remove(note_id: number) {
    return this.prisma.counselor_notes.delete({ where: { note_id } });
  }
}
