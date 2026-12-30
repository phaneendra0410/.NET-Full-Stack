import { ApplicationService } from './../../services/application';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { JobApplication } from '../../models/application.model';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-application-details',
  standalone: true,
imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './application-details.html',
  styleUrl: './application-details.css'
})
export class ApplicationDetailsComponent implements OnInit {

  application?: JobApplication;

  constructor(
    private route: ActivatedRoute,
    private ApplicationService: ApplicationService
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.application =
      this.ApplicationService.getApplicationById(id);

  }

}
