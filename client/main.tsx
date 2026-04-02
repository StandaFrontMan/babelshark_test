import { Meteor } from 'meteor/meteor';
import { CustomersCollection } from '../lib/collections';
import { Translator } from './services/Translator';
import { MutationWatcher } from './services/MutationWatcher';
import { TableRenderer } from './ui/TableRenderer';

Meteor.startup(() => {
  const statusEl = document.getElementById('status');
  if (statusEl) statusEl.innerHTML = '✅ Meteor ready, subscribing...';

  Meteor.subscribe('customers', {
    onReady: async () => {
      console.log('Subscription ready!');
      const customers = CustomersCollection.find().fetch();
      
      if (statusEl) statusEl.innerHTML = `✅ Loaded ${customers.length} customers`;

      const renderer = new TableRenderer('customers-list');
      renderer.render(customers);

      const initialElements = Array.from(document.querySelectorAll('.__t'));
      await Translator.translateElements(initialElements);

      const watcher = new MutationWatcher();
      watcher.startObserving('customersTable');
    },
    onError: (err: Error) => {
      console.error('Subscription error:', err);
      if (statusEl) statusEl.innerHTML = `<div class="alert alert-danger">Error: ${err.message}</div>`;
    }
  });
});