import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-profile.component.html',
  styles: [`
    .profile-container { padding: 24px; max-width: 600px; margin: 0 auto; }
    .profile-card {
      background: #fff; border: 1px solid #e0e0e0; border-radius: 8px; padding: 24px;
    }
    .profile-header {
      display: flex; align-items: center; gap: 16px; margin-bottom: 24px;
    }
    .profile-avatar {
      width: 64px; height: 64px; border-radius: 50%;
      background: #3498db; color: #fff; display: flex;
      align-items: center; justify-content: center;
      font-size: 1.5rem; font-weight: 600;
    }
    .profile-name h2 { margin: 0; color: #1a1a2e; }
    .profile-name p { margin: 4px 0 0; color: #666; }
    .profile-details { display: grid; gap: 12px; }
    .detail-row {
      display: flex; justify-content: space-between;
      padding: 8px 0; border-bottom: 1px solid #f0f0f0;
    }
    .detail-label { color: #999; font-size: 0.9rem; }
    .detail-value { font-weight: 500; color: #333; }
    .btn-back {
      background: none; border: none; color: #3498db;
      cursor: pointer; margin-bottom: 16px; font-size: 1rem;
    }
  `]
})
export class UserProfileComponent implements OnInit {
  user: User | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.params['id'];
    this.userService.getUser(id).subscribe(user => {
      this.user = user;
    });
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }
}
