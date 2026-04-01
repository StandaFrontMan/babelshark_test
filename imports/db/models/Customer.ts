import { BaseEntity, Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('customers')
export class Customer extends BaseEntity {
  @PrimaryColumn()
  id!: number;

  @Column()
  fname!: string;

  @Column()
  lname!: string;

  @Column({ name: 'position_id' })
  positionId!: number;
}

