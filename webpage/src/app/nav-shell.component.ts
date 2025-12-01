import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-nav-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen grid md:grid-cols-[240px_1fr] bg-slate-100 text-slate-900">
      <aside class="bg-white shadow-sm border-r border-slate-200">
        <div class="p-4">
          <h1 class="text-xl font-semibold">Internal Tools</h1>
          <p class="text-sm text-slate-500">TurboJets Support</p>
        </div>
        <nav class="px-4 space-y-2">
          <a routerLink="/" routerLinkActive="bg-blue-100 text-blue-700"
            class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 transition">
            <span class="material-icons text-lg">dashboard</span>
            <span>Overview</span>
          </a>
          <a routerLink="/tickets" routerLinkActive="bg-blue-100 text-blue-700"
            class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 transition">
            <span class="material-icons text-lg">confirmation_number</span>
            <span>Tickets</span>
          </a>
          <a routerLink="/knowledge" routerLinkActive="bg-blue-100 text-blue-700"
            class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 transition">
            <span class="material-icons text-lg">menu_book</span>
            <span>Knowledgebase</span>
          </a>
          <a routerLink="/logs" routerLinkActive="bg-blue-100 text-blue-700"
            class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 transition">
            <span class="material-icons text-lg">subject</span>
            <span>Live Logs</span>
          </a>
        </nav>
      </aside>
      <main class="p-4 md:p-8">
        <router-outlet />
      </main>
    </div>
  `,
})
export class NavShellComponent {}
