import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Ticket {
  id: string;
  subject: string;
  status: 'Open' | 'In Progress' | 'Closed';
  createdAt: string;
}

@Component({
  standalone: true,
  selector: 'app-ticket-viewer',
  imports: [CommonModule],
  template: `
    <section class="space-y-4">
      <div class="flex items-center justify-between flex-wrap gap-3">
        <h2 class="text-2xl font-semibold">Ticket Viewer</h2>
        <div class="flex gap-2">
          <button
            *ngFor="let filter of filters"
            (click)="activeFilter = filter"
            [class.bg-blue-600]="activeFilter === filter"
            [class.text-white]="activeFilter === filter"
            class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-blue-50 text-sm"
          >
            {{ filter }}
          </button>
        </div>
      </div>
      <div class="overflow-auto bg-white rounded-xl shadow-sm border border-slate-200">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-slate-50 text-slate-600">
            <tr>
              <th class="px-4 py-2">ID</th>
              <th class="px-4 py-2">Subject</th>
              <th class="px-4 py-2">Status</th>
              <th class="px-4 py-2">Created</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let ticket of filteredTickets" class="border-t border-slate-200">
              <td class="px-4 py-2 font-mono text-xs">{{ ticket.id }}</td>
              <td class="px-4 py-2">{{ ticket.subject }}</td>
              <td class="px-4 py-2">
                <span class="px-2 py-1 rounded-full text-xs"
                  [ngClass]="{
                    'bg-amber-100 text-amber-800': ticket.status === 'Open',
                    'bg-indigo-100 text-indigo-800': ticket.status === 'In Progress',
                    'bg-emerald-100 text-emerald-800': ticket.status === 'Closed'
                  }"
                >
                  {{ ticket.status }}
                </span>
              </td>
              <td class="px-4 py-2 text-slate-500">{{ ticket.createdAt }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `,
})
export class TicketViewerComponent {
  filters: Ticket['status'][] = ['Open', 'In Progress', 'Closed'];
  activeFilter: Ticket['status'] = 'Open';

  tickets: Ticket[] = [
    { id: '#2451', subject: 'Payment not processing', status: 'Open', createdAt: '10:41' },
    { id: '#2450', subject: 'Seat upgrade request', status: 'In Progress', createdAt: '10:30' },
    { id: '#2449', subject: 'Account locked out', status: 'Closed', createdAt: '10:10' },
    { id: '#2448', subject: 'Boarding pass missing', status: 'Open', createdAt: '09:50' },
    { id: '#2447', subject: 'Refund status check', status: 'Closed', createdAt: '09:42' }
  ];

  get filteredTickets(): Ticket[] {
    return this.tickets.filter((ticket) => ticket.status == this.activeFilter);
  }
}
