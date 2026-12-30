import { Injectable } from '@angular/core';
import { JobApplication } from '../models/application.model';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  private applications: JobApplication[] = [];
  private nextId = 1;

  addApplication(application: Omit<JobApplication, 'id' | 'submittedAt'>) {

    const newApplication: JobApplication = {
      ...application,
      id: this.nextId++,
      submittedAt: new Date()
    };

    this.applications.push(newApplication);

    return newApplication;
  }

  getAllApplications(): JobApplication[] {
    return [...this.applications];
  }

  getApplicationById(id: number): JobApplication | undefined {
    return this.applications.find(app => app.id === id);
  }

  deleteApplication(id: number): void {
    this.applications = this.applications.filter(app => app.id !== id);
  }
}
