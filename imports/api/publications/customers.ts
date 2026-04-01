import { Meteor } from 'meteor/meteor';
import { AppDataSource } from '../../db/connection';
import { Customer, Position } from '../../db/models';

Meteor.publish('customers', async function () {
  console.log('Publishing customers...');
  
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
    
    const customerRepository = AppDataSource.getRepository(Customer);
    const positionRepository = AppDataSource.getRepository(Position);
    
    const customers = await customerRepository.find();
    const positions = await positionRepository.find();
    
    console.log(`Found ${customers.length} customers and ${positions.length} positions`);
    
    const positionMap = new Map<number, string>();
    positions.forEach(pos => positionMap.set(pos.id, pos.name));
    
    customers.forEach(customer => {
      const fullName = `${customer.fname} ${customer.lname}`;
      const positionName = positionMap.get(customer.positionId) || 'Unknown';
      
      this.added('customers', customer.id.toString(), {
        _id: customer.id.toString(),
        id: customer.id,
        fullName: fullName,
        position_name: positionName
      });
    });
    
    this.ready();
    console.log('Customers publication ready');
  } catch (error) {
    console.error('Error in customers publication:', error);
    this.error(error as Error);
  }
});