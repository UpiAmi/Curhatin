import { PartialType } from '@nestjs/mapped-types';
import { CreateCounselerNoteDto } from './create-counseler-note.dto';

export class UpdateCounselerNoteDto extends PartialType(CreateCounselerNoteDto) {}
