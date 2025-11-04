import { Module } from '@nestjs/common';

import { ProductControllerModule } from './controllers/product/product.controller.module';

@Module({
  imports: [ProductControllerModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
