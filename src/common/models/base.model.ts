import { PrimaryGeneratedColumn } from 'typeorm';
import { AuditModel } from './audit.model';

export abstract class BaseModel extends AuditModel {
  @PrimaryGeneratedColumn('uuid')
  id: string;
}

