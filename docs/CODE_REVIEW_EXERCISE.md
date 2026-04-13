# Code Review Exercise

## Pull Request: Add Task Export Feature

**Author:** developer@company.com
**Branch:** `feature/task-export`
**Description:** Adds ability to export tasks as CSV. Users can filter by status before exporting.

---

Review this PR as if a teammate submitted it. Add your comments directly below each code block using the format:

```
> **REVIEW COMMENT:** [Your comment here]
```

---

### File: `src/app/features/tasks/export/task-export.service.ts` (NEW)

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class TaskExportService {

  constructor(private http: HttpClient) {}

  // ISSUE #1: Silent error -- catches error and returns empty array
  getTasksForExport(status?: string): Observable<any[]> {
    let url = 'http://localhost:3001/api/tasks';  // ISSUE #4: Hardcoded URL
    if (status) {
      url += '?status=' + status;
    }
    return this.http.get<any[]>(url).pipe(
      catchError(error => {
        console.log('Export failed');
        return of([]);
      })
    );
  }

  generateCsv(tasks: any[]): string {
    if (!tasks.length) return '';

    const headers = Object.keys(tasks[0]);
    const rows = tasks.map((task: any) =>
      headers.map(h => `"${task[h]}"`).join(',')
    );

    return [headers.join(','), ...rows].join('\n');
  }

  downloadCsv(content: string, filename: string): void {
    const blob = new Blob([content], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  }
}
```

[Your review comments for this file here]

---

### File: `src/app/features/tasks/export/task-export.component.ts` (NEW)

```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskExportService } from './task-export.service';

@Component({
  selector: 'app-task-export',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="export-container">
      <h3>Export Tasks</h3>

      <div class="filter-group">
        <label>Filter by status:</label>
        <select [(ngModel)]="selectedStatus">
          <option value="">All</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div class="preview" *ngIf="tasks.length > 0">
        <p>{{ tasks.length }} tasks ready to export</p>
      </div>

      <button (click)="exportTasks()" [disabled]="isExporting">
        {{ isExporting ? 'Exporting...' : 'Export CSV' }}
      </button>
    </div>
  `
})
export class TaskExportComponent implements OnInit {
  selectedStatus = '';
  tasks: any[] = [];  // ISSUE #3: using 'any' type
  isExporting = false;

  constructor(private exportService: TaskExportService) {}

  // ISSUE #2: subscribes in ngOnInit without cleanup
  ngOnInit(): void {
    this.exportService.getTasksForExport().subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  exportTasks(): void {
    this.isExporting = true;

    this.exportService.getTasksForExport(this.selectedStatus).subscribe(tasks => {
      const csv = this.exportService.generateCsv(tasks);
      this.exportService.downloadCsv(csv, `tasks-export-${Date.now()}.csv`);
      this.isExporting = false;
    });
  }

  // ISSUE #2 continued: no ngOnDestroy / no unsubscribe
}
```

[Your review comments for this file here]

---

### ISSUE #5: No unit tests included in this PR.

[Your review comments about testing here]

---

## Your Overall PR Assessment

**Approve / Request Changes / Reject:** [Your decision]

**Summary comments:**

[Write your overall assessment of this PR here]
