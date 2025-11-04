import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductServiceModule } from 'src/services/products/product.service';

@Module({
  imports: [ProductServiceModule],
  controllers: [ProductController],
})
export class ProductControllerModule {}
