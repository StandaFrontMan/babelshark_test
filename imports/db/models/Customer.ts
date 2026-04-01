import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('customers')
export class Customer {
  @PrimaryColumn()
  id!: number;

  @Column()
  fname!: string;

  @Column()
  lname!: string;

  @Column({ name: 'position_id' })
  positionId!: number;
}

