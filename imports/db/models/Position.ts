import { BaseEntity, Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('positions')
export class Position extends BaseEntity {
  @PrimaryColumn()
  id!: number;

  @Column()
  name!: string;
}