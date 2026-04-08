import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  selectedRole: string | null = null;
  email = '';
  password = '';

  
  isLoading = false;

  constructor(private authService: AuthService, private router: Router) {}

  selectRole(role: string) {
    this.selectedRole = role;
    this.email = `${role}@salzburger-hof.com`;
    this.password = 'password123';
  }

  cancelLogin() {
    this.selectedRole = null;
    this.email = '';
    this.password = '';
  }

  async login() {
    if (this.selectedRole && this.email && this.password) {
      this.isLoading = true;
      await this.authService.mockLogin(this.selectedRole, this.email);
      this.isLoading = false;
      
      switch (this.selectedRole) {
        case 'admin': this.router.navigate(['/admin']); break;
        case 'receptionist': this.router.navigate(['/receptionist']); break;
        case 'housekeeping': this.router.navigate(['/housekeeping']); break;
        case 'maintenance': this.router.navigate(['/maintenance']); break;
      }
    }
  }
}
