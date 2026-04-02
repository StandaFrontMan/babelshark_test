import type { CustomerDocument } from '../../lib/types';
import { Translator } from '../services/Translator';

export class TableRenderer {
  private containerId: string;

  constructor(containerId: string) {
    this.containerId = containerId;
  }

  render(customers: CustomerDocument[]) {
    const listEl = document.getElementById(this.containerId);
    if (!listEl) return;

    if (customers.length === 0) {
      listEl.innerHTML = '<div class="alert alert-warning">No customers found in database</div>';
      return;
    }

    let html = `
      <table class="table table-striped table-bordered" id="customersTable">
        <thead class="table-dark">
          <tr><th>ID</th><th>Full Name</th><th>Position</th></tr>
        </thead>
        <tbody>
    `;

    customers.forEach((c) => {
      html += `
        <tr>
          <td>${c.id}</td>
          <td>${c.fullName}</td>
          <td class="__t">${c.position_name}</td>
        </tr>
      `;
    });

    html += `
        </tbody>
      </table>
      <div class="mt-3">
        <button class="btn btn-primary" id="addRowBtn">Add Test Row</button>
        <button class="btn btn-secondary ms-2" id="refreshBtn">Refresh Translations</button>
      </div>
    `;

    listEl.innerHTML = html;
    this.attachEventListeners();
  }

  private attachEventListeners() {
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
      await Translator.refreshAll();
    });
  }
}
