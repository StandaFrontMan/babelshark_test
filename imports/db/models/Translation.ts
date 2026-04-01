import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('translations')
export class Translation {
  @PrimaryColumn()
  token!: string;

  @Column()
  translation!: string;
}