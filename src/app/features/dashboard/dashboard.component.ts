import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Task } from '../../core/models/task.model';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  tasks: Task[] = [];
  users: User[] = [];
  isLoading = true;

  // Stats
  totalTasks = 0;
  todoCount = 0;
  inProgressCount = 0;
  doneCount = 0;
  criticalCount = 0;
  overdueTasks: Task[] = [];
  recentTasks: Task[] = [];

  // INTENTIONAL: Direct HTTP calls instead of using a service
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // INTENTIONAL: Multiple subscribes without cleanup, inline data processing
    this.http.get<Task[]>(`${environment.apiUrl}/tasks`).subscribe(tasks => {
      this.tasks = tasks;
      this.totalTasks = tasks.length;
      this.todoCount = tasks.filter(t => t.status === 'todo').length;
      this.inProgressCount = tasks.filter(t => t.status === 'in-progress').length;
      this.doneCount = tasks.filter(t => t.status === 'done').length;
      this.criticalCount = tasks.filter(t => t.priority === 'critical').length;

      this.overdueTasks = tasks.filter(t => {
        const dueDate = new Date(t.dueDate);
        return dueDate < new Date() && t.status !== 'done';
      });

      this.recentTasks = tasks
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5);

      this.isLoading = false;
    });

    this.http.get<User[]>(`${environment.apiUrl}/users`).subscribe(users => {
      this.users = users;
    });
  }

  getAssigneeName(assigneeId: number): string {
    const user = this.users.find(u => u.id === assigneeId);
    return user?.displayName || 'Unassigned';
  }

  getCompletionPercentage(): number {
    if (this.totalTasks === 0) return 0;
    return Math.round((this.doneCount / this.totalTasks) * 100);
  }
}
