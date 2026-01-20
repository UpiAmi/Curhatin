import { Controller, Get, Post, Body, Patch, Param, Delete, Request, } from '@nestjs/common';
import { MoodEntriesService } from './mood_entries.service';
import { CreateMoodEntryDto } from './dto/create-mood_entry.dto';
import { UpdateMoodEntryDto } from './dto/update-mood_entry.dto';

@Controller('mood-entries')
export class MoodEntriesController {
  constructor(private readonly moodEntriesService: MoodEntriesService) {}

 @Post()
create(@Body() createMoodEntryDto: CreateMoodEntryDto) {
  return this.moodEntriesService.create(createMoodEntryDto);
}

  @Get()
  findAll() {
    return this.moodEntriesService.findAll();
  }
  
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.moodEntriesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMoodEntryDto: UpdateMoodEntryDto) {
    return this.moodEntriesService.update(+id, updateMoodEntryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.moodEntriesService.remove(+id);
  }
}