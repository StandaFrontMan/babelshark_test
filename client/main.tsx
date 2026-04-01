import { Meteor } from 'meteor/meteor';
import { CustomersCollection } from '../lib/collections';

// Функция перевода
async function translateElements(elements: Element[]) {
  for (const el of elements) {
    const original = el.textContent?.trim();
    if (original && !el.hasAttribute('data-translated')) {
      try {
        const translated = await Meteor.callAsync('translate', original);
        if (translated !== original) {
          el.textContent = translated;
          el.setAttribute('data-translated', 'true');
          console.log(`✓ Translated: "${original}" → "${translated}"`);
        }
      } catch (error) {
        console.error(`Translation failed:`, error);
      }
    }
  }
}

Meteor.startup(() => {
  const statusEl = document.getElementById('status');
  if (statusEl) statusEl.innerHTML = '✅ Meteor ready, subscribing...';
  console.log('✅ Client started, CustomersCollection available:', !!CustomersCollection);

  Meteor.subscribe('customers', {
    onReady: async () => {
      console.log('Subscription ready!');
      const customers = CustomersCollection.find().fetch();
      console.log('Customers data:', customers);

      if (statusEl) statusEl.innerHTML = `✅ Loaded ${customers.length} customers`;

      const listEl = document.getElementById('customers-list');
      if (!listEl) return;

      if (customers.length === 0) {
        listEl.innerHTML = '<div class="alert alert-warning">No customers found in database</div>';
        return;
      }

      // Рендерим таблицу
      let html = `
        <table class="table table-striped table-bordered" id="customersTable">
          <thead class="table-dark">
            <tr><th>ID</th><th>Full Name</th><th>Position</th></tr>
          </thead>
          <tbody>
      `;

      customers.forEach(c => {
        html += `
          <tr>
            <td>${c.id}</td>
            <td>${c.fullName}</td>
            <td class="__t">${c.position_name}</td>
          </tr>
        `;
      });

      html += `</tbody></table>
        <div class="mt-3">
          <button class="btn btn-primary" id="addRowBtn">Add Test Row</button>
          <button class="btn btn-secondary ms-2" id="refreshBtn">Refresh Translations</button>
        </div>
      `;

      listEl.innerHTML = html;

      // Переводим существующие элементы
      const elements = document.querySelectorAll('.__t');
      await translateElements(Array.from(elements));

      // Настраиваем MutationObserver
      const table = document.getElementById('customersTable');
      if (table) {
        const observer = new MutationObserver(async (mutations) => {
          const newElements: Element[] = [];
          for (const mutation of mutations) {
            if (mutation.type === 'childList') {
              mutation.addedNodes.forEach(node => {
                const el = node as Element;
                if (el.nodeType === 1) {
                  if (el.classList && el.classList.contains('__t')) {
                    newElements.push(el);
                  }
                  const children = el.querySelectorAll ? el.querySelectorAll('.__t') : [];
                  newElements.push(...Array.from(children));
                }
              });
            }
          }
          if (newElements.length) {
            await translateElements(newElements);
          }
        });

        observer.observe(table, { childList: true, subtree: true });
        console.log('✅ MutationObserver active');
      }

      // Обработчики кнопок
      document.getElementById('addRowBtn')?.addEventListener('click', () => {
        const tbody = document.querySelector('#customersTable tbody');
        if (tbody) {
          const newId = Date.now();
          const positions = ['officer', 'manager', 'operator'];
          const newPosition = positions[Math.floor(Math.random() * 3)];
          const row = document.createElement('tr');
          row.innerHTML = `
            <td>${newId}</td>
            <td>Test User ${newId}</td>
            <td class="__t">${newPosition}</td>
          `;
          tbody.appendChild(row);
          console.log(`Added row with: ${newPosition}`);
        }
      });

      document.getElementById('refreshBtn')?.addEventListener('click', async () => {
        document.querySelectorAll('.__t').forEach(el => {
          el.removeAttribute('data-translated');
        });
        await translateElements(Array.from(document.querySelectorAll('.__t')));
        console.log('Translations refreshed');
      });
    },
    onError: (err: Error) => {
      console.error('Subscription error:', err);
      if (statusEl) statusEl.innerHTML = `<div class="alert alert-danger">Error: ${err.message}</div>`;
    }
  });
});