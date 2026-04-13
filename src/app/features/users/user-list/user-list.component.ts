import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../services/user.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="user-list-container">
      <h2>Team Members</h2>
      <div class="user-grid">
        <div class="user-card" *ngFor="let user of users" [routerLink]="['/users', user.id]">
          <div class="user-avatar">{{ user.displayName.charAt(0) || '?' }}</div>
          <div class="user-info">
            <h3>{{ user.displayName }}</h3>
            <p>{{ user.email }}</p>
            <span class="user-role-badge">{{ user.role }}</span>
          </div>
        </div>
      </div>
      <p *ngIf="users.length === 0 && !isLoading">No users found.</p>
      <p *ngIf="isLoading">Loading users...</p>
    </div>
  `,
  styles: [`
    .user-list-container { padding: 24px; max-width: 1200px; margin: 0 auto; }
    .user-list-container h2 { margin: 0 0 24px; color: #1a1a2e; }
    .user-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
    .user-card {
      display: flex; align-items: center; gap: 16px;
      background: #fff; border: 1px solid #e0e0e0; border-radius: 8px;
      padding: 16px; cursor: pointer; transition: box-shadow 0.2s;
    }
    .user-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    .user-avatar {
      width: 48px; height: 48px; border-radius: 50%;
      background: #3498db; color: #fff; display: flex;
      align-items: center; justify-content: center;
      font-size: 1.25rem; font-weight: 600; flex-shrink: 0;
    }
    .user-info h3 { margin: 0; color: #333; }
    .user-info p { margin: 4px 0; color: #666; font-size: 0.9rem; }
    .user-role-badge {
      display: inline-block; padding: 2px 8px; border-radius: 12px;
      background: #ecf0f1; color: #555; font-size: 0.75rem; text-transform: capitalize;
    }
  `]
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  isLoading = true;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    // Loads all users at once -- for the minimal dataset this is fine
    this.userService.getUsers().subscribe(users => {
      this.users = users;
      this.isLoading = false;
    });
  }
}
