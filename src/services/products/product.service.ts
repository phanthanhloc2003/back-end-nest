import { Module } from '@nestjs/common';
import { productProviders } from 'src/providers/product.providers';
import { ProductService } from './product.service.module';
import { DatabaseModule } from 'src/config/database.module';

@Module({
  imports: [DatabaseModule],
  providers: [...productProviders, ProductService],
  exports: [ProductService],
})
export class ProductServiceModule {}
