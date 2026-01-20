import { Test, TestingModule } from '@nestjs/testing';
import { MoodEntriesController } from './mood_entries.controller';
import { MoodEntriesService } from './mood_entries.service';

describe('MoodEntriesController', () => {
  let controller: MoodEntriesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MoodEntriesController],
      providers: [MoodEntriesService],
    }).compile();

    controller = module.get<MoodEntriesController>(MoodEntriesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
