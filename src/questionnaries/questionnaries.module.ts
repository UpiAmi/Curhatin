import { Module } from '@nestjs/common';
import { QuestionnariesService } from './questionnaries.service';
import { QuestionnariesController } from './questionnaries.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [QuestionnariesController],
  providers: [QuestionnariesService],
})
export class QuestionnariesModule {}
