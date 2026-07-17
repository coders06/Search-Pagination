import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(body: any) {
    return this.prisma.product.create({
      data: {
        title: body.title,
        price: Number(body.price),
      },
    });
  }

async findAll(
  contains?: string,
  minPrice?: number,
  maxPrice?: number,
  sort?: string,
  page: number = 1,
) {
  const limit = 3;

  return this.prisma.product.findMany({
    where: {
      title: contains
        ? {
            contains,
            mode: 'insensitive',
          }
        : undefined,

      price: {
        gte: minPrice,
        lte: maxPrice,
      },
    },

    orderBy: sort
      ? {
          price: sort === 'desc' ? 'desc' : 'asc',
        }
      : undefined,

    skip: (page - 1) * limit,
    take: limit,
  });
}
}