import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

import { Show } from '../../models/show.model';
import { ShowService } from '../../Services/ShowService';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe-pipe';
import { RatingStatusPipe } from '../../pipes/rating-status.pipe-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe-pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe-pipe';


@Component({
  selector: 'app-show-details',
  imports: [
    RouterLink,
    DatePipe,
    RuntimeFormatPipe,
    RatingStatusPipe,
    GenreFormatPipe,
    ShowStatusPipe
  ],
  templateUrl: './show-details.html'
})
export class ShowDetails implements OnInit {

  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  show: Show | null = null;

  loading = false;
  errorMessage = '';

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid show ID.';
      return;
    }

    this.loadShow(id);
  }

  loadShow(id: number): void {

    this.loading = true;

    this.showService.getShowById(id).subscribe({

      next: (data) => {
        this.show = data;
        this.loading = false;
      },

      error: () => {
        this.errorMessage = 'Unable to load show details.';
        this.loading = false;
      }

    });

  }

}
