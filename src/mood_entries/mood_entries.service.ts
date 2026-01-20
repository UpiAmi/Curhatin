import { Injectable } from '@nestjs/common';
import { CreateMoodEntryDto } from './dto/create-mood_entry.dto';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateMoodEntryDto } from './dto/update-mood_entry.dto';

@Injectable()
export class MoodEntriesService {
  constructor(private prisma: PrismaService) {}

  create(createMoodEntryDto: CreateMoodEntryDto) {
  return this.prisma.mood_entries.create({
    data: createMoodEntryDto,
  });
}

  findAll() {
    return this.prisma.mood_entries.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

   findOne(id: number) {
    return this.prisma.mood_entries.findUnique({
      where: { mood_id: id },
    });
  }

  update(id: number, updateMoodEntryDto: UpdateMoodEntryDto) {
    return this.prisma.mood_entries.update({
      where: { mood_id: id },
      data: updateMoodEntryDto,
    });
  }

  remove(id: number) {
    return this.prisma.mood_entries.delete({
      where: { mood_id: id },
    });
  }
}
