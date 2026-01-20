import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CounselerNotesService } from './counseler-notes.service';
import { CreateCounselerNoteDto } from './dto/create-counseler-note.dto';
import { UpdateCounselerNoteDto } from './dto/update-counseler-note.dto';

@Controller('counseler-notes')
export class CounselerNotesController {
  constructor(private readonly counselerNotesService: CounselerNotesService) {}

  @Post()
  create(@Body() createCounselerNoteDto: CreateCounselerNoteDto) {
    return this.counselerNotesService.create(createCounselerNoteDto);
  }

  @Get()
  findAll() {
    return this.counselerNotesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.counselerNotesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCounselerNoteDto: UpdateCounselerNoteDto) {
    return this.counselerNotesService.update(+id, updateCounselerNoteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.counselerNotesService.remove(+id);
  }
}
