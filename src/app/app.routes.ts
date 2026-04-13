import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

// [C3] INTENTIONAL: All components eagerly imported -- no lazy loading
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { TaskListComponent } from './features/tasks/task-list/task-list.component';
import { TaskDetailComponent } from './features/tasks/task-detail/task-detail.component';
import { TaskFormComponent } from './features/tasks/task-form/task-form.component';
import { UserListComponent } from './features/users/user-list/user-list.component';
import { UserProfileComponent } from './features/users/user-profile/user-profile.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'tasks', component: TaskListComponent, canActivate: [authGuard] },
  { path: 'tasks/new', component: TaskFormComponent, canActivate: [authGuard] },
  { path: 'tasks/:id', component: TaskDetailComponent, canActivate: [authGuard] },
  { path: 'tasks/:id/edit', component: TaskFormComponent, canActivate: [authGuard] },
  { path: 'users', component: UserListComponent, canActivate: [authGuard] },
  { path: 'users/:id', component: UserProfileComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/dashboard' }
];
