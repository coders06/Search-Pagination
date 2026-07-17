import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() body: any) {
    return this.productsService.create(body);
  }

  @Get()
findAll(
  @Query('contains') contains?: string,
  @Query('minPrice') minPrice?: string,
  @Query('maxPrice') maxPrice?: string,
  @Query('sort') sort?: string,
  @Query('page') page?: string,
) {
  return this.productsService.findAll(
    contains,
    minPrice ? Number(minPrice) : undefined,
    maxPrice ? Number(maxPrice) : undefined,
    sort,
    page ? Number(page) : 1,
  );
}
}