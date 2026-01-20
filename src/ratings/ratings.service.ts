import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  create(createRatingDto: CreateRatingDto) {
    return this.prisma.ratings.create({ data: createRatingDto });
  }

  findAll() {
    return this.prisma.ratings.findMany();
  }

  findOne(rating_id: number) {
    return this.prisma.ratings.findUnique({ where: { rating_id } });
  }

  update(rating_id: number, updateRatingDto: UpdateRatingDto) {
    return this.prisma.ratings.update({ where: { rating_id }, data: updateRatingDto });
  }

  remove(rating_id: number) {
    return this.prisma.ratings.delete({ where: { rating_id } });
  }
}
