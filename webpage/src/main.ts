import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Routes } from '@angular/router';
import { AppComponent } from './app/app.component';
import { DashboardComponent } from './app/dashboard.component';
import { TicketViewerComponent } from './app/ticket-viewer.component';
import { KnowledgebaseEditorComponent } from './app/knowledgebase-editor.component';
import { LiveLogsComponent } from './app/live-logs.component';
import { provideHttpClient } from '@angular/common/http';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'tickets', component: TicketViewerComponent },
  { path: 'knowledge', component: KnowledgebaseEditorComponent },
  { path: 'logs', component: LiveLogsComponent },
  { path: '**', redirectTo: '' },
];

bootstrapApplication(AppComponent, {
  providers: [provideAnimations(), provideRouter(routes), provideHttpClient()],
}).catch((err) => console.error(err));
