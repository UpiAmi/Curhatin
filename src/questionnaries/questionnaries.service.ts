import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuestionnaryDto } from './dto/create-questionnary.dto';
import { UpdateQuestionnaryDto } from './dto/update-questionnary.dto';

@Injectable()
export class QuestionnariesService {
  constructor(private prisma: PrismaService) {}
  

  create(data: CreateQuestionnaryDto) {
      return this.prisma.questionnaries.create({ data });
    }
  
    findAll() {
      return this.prisma.questionnaries.findMany();
    }

    findOne(questionnaire_id: number) {
      return this.prisma.questionnaries.findUnique({ where: { questionnaire_id } });
    }

    update(questionnaire_id: number, data: UpdateQuestionnaryDto) {
      return this.prisma.questionnaries.update({ where: { questionnaire_id }, data });
    }

    remove(questionnaire_id: number) {
      return this.prisma.questionnaries.delete({ where: { questionnaire_id } });
    }
  }
