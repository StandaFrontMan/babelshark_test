import { Mongo } from 'meteor/mongo';
import type { CustomerDocument } from './types';

export const CustomersCollection = new Mongo.Collection<CustomerDocument>('customers');
