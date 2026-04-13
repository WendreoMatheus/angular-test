import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TaskService } from '../services/task.service';
import { Task } from '../../../core/models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent implements OnInit {
  taskForm!: FormGroup;
  isEditing = false;
  taskId: number | null = null;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required]],
      status: ['todo', [Validators.required]],
      priority: ['medium', [Validators.required]],
      assigneeId: [null],
      dueDate: ['']
    });

    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditing = true;
      this.taskId = +id;
      this.loadTask(this.taskId);
    }
  }

  loadTask(id: number): void {
    this.taskService.getTask(id).subscribe(task => {
      this.taskForm.patchValue(task);
    });
  }

  onSubmit(): void {
    if (this.taskForm.invalid) return;

    this.isSubmitting = true;
    const data = this.taskForm.value;
    data.createdAt = new Date().toISOString();

    if (this.isEditing && this.taskId) {
      this.taskService.updateTask(this.taskId, data).subscribe(() => {
        this.isSubmitting = false;
        // [B5] INTENTIONAL: Form is NOT reset after submission
        // This can cause duplicate submissions
        this.router.navigate(['/tasks', this.taskId]);
      });
    } else {
      this.taskService.createTask(data).subscribe(() => {
        this.isSubmitting = false;
        // [B5] INTENTIONAL: Form is NOT reset, submit button not disabled properly
        this.router.navigate(['/tasks']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}
