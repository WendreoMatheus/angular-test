import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TaskService } from '../services/task.service';
import { ApiService } from '../../../core/services/api.service';
import { Task, TaskComment } from '../../../core/models/task.model';
import { User } from '../../../core/models/user.model';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, TimeAgoPipe],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss'
})
export class TaskDetailComponent implements OnInit {
  task: Task | null = null;
  assignee: User | null = null;
  comments: TaskComment[] = [];
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService,
    private apiService: ApiService
  ) {}

  // [C1] INTENTIONAL: Nested subscribes -- callback hell
  // Should use switchMap/combineLatest/forkJoin
  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const taskId = +params['id'];
      this.taskService.getTask(taskId).subscribe(task => {
        this.task = task;
        this.apiService.getUser(task.assigneeId).subscribe(user => {
          this.assignee = user;
          this.apiService.getComments(taskId).subscribe(comments => {
            this.comments = comments;
            this.isLoading = false;
          });
        });
      });
    });
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }

  goBack(): void {
    this.router.navigate(['/tasks']);
  }

  deleteTask(): void {
    if (this.task && confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(this.task.id).subscribe(() => {
        this.router.navigate(['/tasks']);
      });
    }
  }
}
