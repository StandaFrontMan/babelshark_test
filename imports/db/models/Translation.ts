import { BaseEntity, Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('translations')
export class Translation extends BaseEntity {
  @PrimaryColumn()
  token!: string;

  @Column()
  translation!: string;
}