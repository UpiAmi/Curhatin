import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { QuestionnariesService } from './questionnaries.service';
import { CreateQuestionnaryDto } from './dto/create-questionnary.dto';
import { UpdateQuestionnaryDto } from './dto/update-questionnary.dto';

@Controller('questionnaries')
export class QuestionnariesController {
  constructor(private readonly questionnariesService: QuestionnariesService) {}

  @Post()
  create(@Body() createQuestionnaryDto: CreateQuestionnaryDto) {
    return this.questionnariesService.create(createQuestionnaryDto);
  }

  @Get()
  findAll() {
    return this.questionnariesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.questionnariesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateQuestionnaryDto: UpdateQuestionnaryDto) {
    return this.questionnariesService.update(+id, updateQuestionnaryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.questionnariesService.remove(+id);
  }
}
