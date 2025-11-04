import { Column } from 'typeorm';
import { TimeAuditModel } from './time-audit.model';

export abstract class UserAuditModel extends TimeAuditModel {
  @Column({ type: 'uuid', nullable: true, name: 'created_by' })
  createdBy: string;

  @Column({ type: 'uuid', nullable: true, name: 'updated_by' })
  updatedBy: string;
}

