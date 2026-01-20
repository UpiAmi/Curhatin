import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { QuestionnariesModule } from './questionnaries/questionnaries.module';
import { MoodEntriesModule } from './mood_entries/mood_entries.module';
import { AdminsModule } from './admins/admins.module';
import { ArticleModule } from './article/article.module';
import { CounselorModule } from './counselor/counselor.module';
import { SessionModule } from './session/session.module';
import { MessagesModule } from './messages/messages.module';
import { CounselerNotesModule } from './counseler-notes/counseler-notes.module';
import { VideoCallsModule } from './video-calls/video-calls.module';
import { RatingsModule } from './ratings/ratings.module';
import { AuthModule } from './auth/auth.module';
import { JwtGuard } from './auth/guards/jwt.guard';

@Module({
  imports: [UserModule, PrismaModule, QuestionnariesModule, MoodEntriesModule, AdminsModule, ArticleModule, CounselorModule, SessionModule, MessagesModule, CounselerNotesModule, VideoCallsModule, RatingsModule, AuthModule],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: JwtGuard,
    },
  ],
})
export class AppModule {}
