import { Entity, Column } from 'typeorm';
import { BaseModel } from '../common/models';

@Entity('products')
export class Product extends BaseModel {
  @Column({ length: 100 })
  name: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ nullable: true })
  description: string;
}
