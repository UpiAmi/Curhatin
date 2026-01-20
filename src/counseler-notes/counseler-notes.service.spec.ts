import { Test, TestingModule } from '@nestjs/testing';
import { CounselerNotesService } from './counseler-notes.service';

describe('CounselerNotesService', () => {
  let service: CounselerNotesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CounselerNotesService],
    }).compile();

    service = module.get<CounselerNotesService>(CounselerNotesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
