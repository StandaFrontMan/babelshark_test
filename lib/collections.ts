import { Mongo } from 'meteor/mongo';
import type { CustomerDocument } from './types';
import { Meteor } from 'meteor/meteor';

export const CustomersCollection = new Mongo.Collection<CustomerDocument>('customers');

if (Meteor.isClient) {
  (window as any).CustomersCollection = CustomersCollection;
}
