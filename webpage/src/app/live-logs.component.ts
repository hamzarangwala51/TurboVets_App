import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-live-logs',
  imports: [CommonModule],
  template: `
    <section class="space-y-4">
      <div class="flex items-center justify-between gap-3 flex-wrap">
        <h2 class="text-2xl font-semibold">Live Logs</h2>
        <button class="px-3 py-1.5 rounded-lg bg-slate-900 text-white" (click)="reset()">
          Clear
        </button>
      </div>
      <div class="bg-black text-green-200 rounded-lg p-4 h-80 overflow-auto text-sm font-mono">
        <div *ngFor="let log of logs">{{ log }}</div>
      </div>
    </section>
  `,
})
export class LiveLogsComponent implements OnInit, OnDestroy {
  logs: string[] = [];
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.timer = setInterval(() => {
      const now = new Date().toLocaleTimeString();
      const events = ['cache refresh', 'db read', 'queue ack', 'auth token', 'webhook ping'];
      const pick = events[Math.floor(Math.random() * events.length)];
      const updated = [...this.logs, `[${now}] ${pick} succeeded`];
      this.logs = updated.slice(-200);
    }, 1500);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  reset() {
    this.logs = [];
  }
}
