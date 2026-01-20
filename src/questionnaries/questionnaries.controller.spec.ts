import { Test, TestingModule } from '@nestjs/testing';
import { QuestionnariesController } from './questionnaries.controller';
import { QuestionnariesService } from './questionnaries.service';

describe('QuestionnariesController', () => {
  let controller: QuestionnariesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [QuestionnariesController],
      providers: [QuestionnariesService],
    }).compile();

    controller = module.get<QuestionnariesController>(QuestionnariesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
