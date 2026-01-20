import { Module } from '@nestjs/common';
import { CounselerNotesService } from './counseler-notes.service';
import { CounselerNotesController } from './counseler-notes.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [CounselerNotesController],
  providers: [CounselerNotesService],
})
export class CounselerNotesModule {}
