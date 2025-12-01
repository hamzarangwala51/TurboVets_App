import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  template: `
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold">Overview</h2>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <p class="text-sm text-slate-500">Open Tickets</p>
          <p class="text-3xl font-bold">32</p>
        </div>
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <p class="text-sm text-slate-500">Avg Response</p>
          <p class="text-3xl font-bold">3m 12s</p>
        </div>
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <p class="text-sm text-slate-500">CSAT</p>
          <p class="text-3xl font-bold text-emerald-600">92%</p>
        </div>
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <p class="text-sm text-slate-500">Agents Online</p>
          <p class="text-3xl font-bold">14</p>
        </div>
      </div>
      <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 class="text-lg font-semibold mb-2">Today</h3>
        <p class="text-slate-600">Monitor ticket load, edit macros, and watch logs from the navigation.</p>
      </div>
    </section>
  `,
})
export class DashboardComponent {}
