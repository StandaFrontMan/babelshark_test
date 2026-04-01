import { Meteor } from 'meteor/meteor';
import { AppDataSource } from '../imports/db/connection';
import '../imports/api/publications/customers';
import '../imports/api/methods/translate';

Meteor.startup(async () => {
  console.log('Server starting...');
  
  try {
    await AppDataSource.initialize();
    console.log('✅ MySQL connected successfully');
  } catch (error) {
    console.error('❌ MySQL connection error:', error);
  }
});