import { ApplicationService } from './../../services/application';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';


import { JobApplication } from '../../models/application.model';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './applications.html',
  styleUrl: './applications.css'
})
export class ApplicationsComponent implements OnInit {

  applications: JobApplication[] = [];

  searchText = '';
  selectedRole = '';

  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  constructor(
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.applications = this.applicationService.getAllApplications();
  }

  get filteredApplications(): JobApplication[] {

    return this.applications.filter(app => {

      const name = app.personalInformation.fullName.toLowerCase();

      const matchesName = name.includes(
        this.searchText.toLowerCase()
      );

      const matchesRole = !this.selectedRole ||
        app.professionalInformation.jobRole === this.selectedRole;

      return matchesName && matchesRole;

    });
  }

  deleteApplication(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this application?'
    );

    if (confirmed) {
      this.applicationService.deleteApplication(id);
      this.loadApplications();
    }
  }

}
