import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVideoCallDto } from './dto/create-video-call.dto';
import { UpdateVideoCallDto } from './dto/update-video-call.dto';

@Injectable()
export class VideoCallsService {
  constructor(private prisma: PrismaService) {}

  create(createVideoCallDto: CreateVideoCallDto) {
    return this.prisma.video_calls.create({ data: createVideoCallDto });
  }

  findAll() {
    return this.prisma.video_calls.findMany();
  }

  findOne(call_id: number) {
    return this.prisma.video_calls.findUnique({ where: { call_id } });
  }

  update(call_id: number, updateVideoCallDto: UpdateVideoCallDto) {
    return this.prisma.video_calls.update({ where: { call_id }, data: updateVideoCallDto });
  }

  remove(call_id: number) {
    return this.prisma.video_calls.delete({ where: { call_id } });
  }
}
