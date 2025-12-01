import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-knowledgebase-editor',
  imports: [FormsModule, CommonModule],
  template: `
    <section class="space-y-4">
      <div class="flex items-center justify-between gap-3 flex-wrap">
        <h2 class="text-2xl font-semibold">Knowledgebase Editor</h2>
        <button
          class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
          (click)="saveDraft()"
        >
          Save Draft
        </button>
      </div>
      <div class="grid gap-4 lg:grid-cols-2">
        <textarea
          class="w-full h-64 p-3 border border-slate-200 rounded-lg shadow-sm focus:outline-none focus:ring"
          [(ngModel)]="content"
          placeholder="Write markdown..."
        ></textarea>
        <div class="bg-white border border-slate-200 rounded-lg shadow-sm p-4">
          <h3 class="text-lg font-semibold mb-2">Preview</h3>
          <div class="space-y-2 leading-relaxed" [innerHTML]="rendered"></div>
        </div>
      </div>
      <p class="text-sm text-slate-500">Changes are stored locally for this session.</p>
    </section>
  `,
})
export class KnowledgebaseEditorComponent {
  content = '# Troubleshooting\n- Restart the app\n- Re-seat SIM card\n- Confirm Wi-Fi enabled';
  rendered = this.toHtml(this.content);

  saveDraft() {
    this.rendered = this.toHtml(this.content);
    alert('Draft saved locally');
  }

  toHtml(markdown: string): string {
    return markdown
      .replace(/^### (.*$)/gim, '<h3 class="text-base font-semibold">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-lg font-semibold">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-xl font-semibold">$1</h1>')
      .replace(/^\- (.*$)/gim, '<li class="list-disc list-inside">$1</li>')
      .replace(/\n\n/g, '<br/>');
  }
}
