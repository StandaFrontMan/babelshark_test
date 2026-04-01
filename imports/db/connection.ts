import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Customer, Position, Translation } from './models';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'root',
  database: 'babelshark',
  entities: [Customer, Position, Translation],
  synchronize: false,
  logging: true,
  charset: 'utf8mb4',
});