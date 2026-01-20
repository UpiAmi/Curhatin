import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CounselorService } from './counselor.service';
import { CreateCounselorDto } from './dto/create-counselor.dto';
import { UpdateCounselorDto } from './dto/update-counselor.dto';

@Controller('counselor')
export class CounselorController {
  constructor(private readonly counselorService: CounselorService) {}

  @Post()
  create(@Body() createCounselorDto: CreateCounselorDto) {
    return this.counselorService.create(createCounselorDto);
  }

  @Get()
  findAll() {
    return this.counselorService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.counselorService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCounselorDto: UpdateCounselorDto) {
    return this.counselorService.update(+id, updateCounselorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.counselorService.remove(+id);
  }
}
