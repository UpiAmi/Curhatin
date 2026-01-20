import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  create(createMessageDto: CreateMessageDto) {
    return this.prisma.messages.create({ data: createMessageDto });
  }

  findAll() {
    return this.prisma.messages.findMany();
  }

  findOne(message_id: number) {
    return this.prisma.messages.findUnique({ where: { message_id } });
  }

  update(message_id: number, updateMessageDto: UpdateMessageDto) {
    return this.prisma.messages.update({ where: { message_id }, data: updateMessageDto });
  }

  remove(message_id: number) {
    return this.prisma.messages.delete({ where: { message_id } });
  }
}
