import { Test, TestingModule } from '@nestjs/testing';
import { CounselerNotesController } from './counseler-notes.controller';
import { CounselerNotesService } from './counseler-notes.service';

describe('CounselerNotesController', () => {
  let controller: CounselerNotesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CounselerNotesController],
      providers: [CounselerNotesService],
    }).compile();

    controller = module.get<CounselerNotesController>(CounselerNotesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
