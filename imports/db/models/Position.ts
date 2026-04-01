import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('positions')
export class Position {
  @PrimaryColumn()
  id!: number;

  @Column()
  name!: string;
}