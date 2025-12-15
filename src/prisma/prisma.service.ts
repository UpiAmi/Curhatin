import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    if (!process.env.DATABASE_URL) {
      console.warn('DATABASE_URL not set — skipping Prisma connect');
      return;
    }

    try {
      await this.$connect();
    } catch (err) {
      console.error('Prisma connect error:', err);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
