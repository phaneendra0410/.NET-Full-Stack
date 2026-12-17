
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


import { AuthService } from '../../services/auth.service';
import { Task } from '../../model/task.model';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  user: any;

  // ADD THIS PROFILE PROPERTY
  profile = {
    name: 'Phaneendra',
    department: 'AI & DS',
    designation: 'Software Developer'
  };

  constructor(private authService: AuthService) {

    this.user = this.authService.getUser();

  }

  tasks: Task[] = [

    {
      id: 1,
      title: 'Complete Angular Project',
      description: 'Develop Employee Management Application',
      status: 'Completed'
    },

    {
      id: 2,
      title: 'Learn TypeScript',
      description: 'Practice interfaces and classes',
      status: 'In Progress'
    },

    {
      id: 3,
      title: 'Database Integration',
      description: 'Understand MySQL database',
      status: 'Pending'
    },

    {
      id: 4,
      title: 'Complete Documentation',
      description: 'Prepare project documentation',
      status: 'Pending'
    }

  ];

}
