import { Meteor } from 'meteor/meteor';
// @ts-ignore
import { LiveMysql, LiveMysqlKeySelector } from 'meteor/vlasky:mysql';

const liveDb = new LiveMysql({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: 'root',
  database: 'babelshark',
  charset: 'utf8mb4'
});

Meteor.publish('customers', function () {
  console.log('Publishing customers reactively via vlasky:mysql...');
  
  // @ts-ignore
  return liveDb.select(
    `SELECT customers.id as _id, customers.id, CONCAT(customers.fname, ' ', customers.lname) as fullName, positions.name as position_name 
     FROM customers 
     JOIN positions ON customers.position_id = positions.id`,
    null,
    LiveMysqlKeySelector.Index(),
    [{ table: 'customers' }, { table: 'positions' }]
  ) as any;
});