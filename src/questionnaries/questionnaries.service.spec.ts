import { Test, TestingModule } from '@nestjs/testing';
import { QuestionnariesService } from './questionnaries.service';

describe('QuestionnariesService', () => {
  let service: QuestionnariesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [QuestionnariesService],
    }).compile();

    service = module.get<QuestionnariesService>(QuestionnariesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
