import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';

@Injectable()
export class ArticleService {
  constructor(private prisma: PrismaService) {}

  create(createArticleDto: CreateArticleDto) {
    return this.prisma.article.create({ data: createArticleDto });
  }

  findAll() {
    return this.prisma.article.findMany();
  }

  findOne(article_id: number) {
    return this.prisma.article.findUnique({ where: { article_id } });
  }

  update(article_id: number, updateArticleDto: UpdateArticleDto) {
    return this.prisma.article.update({ where: { article_id }, data: updateArticleDto });
  }

  remove(article_id: number) {
    return this.prisma.article.delete({ where: { article_id } });
  }
}
