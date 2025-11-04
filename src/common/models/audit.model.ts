import { Column } from 'typeorm';
import { UserAuditModel } from './user-audit.model';

export abstract class AuditModel extends UserAuditModel {

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;
}

