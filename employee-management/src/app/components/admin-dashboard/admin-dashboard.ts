import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployeeList } from '../employee-list/employee-list';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, EmployeeList],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  constructor(public authService: AuthService) {}

  totalEmployees = 5;

}
