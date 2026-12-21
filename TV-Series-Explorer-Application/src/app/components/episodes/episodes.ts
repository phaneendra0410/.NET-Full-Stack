import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';


import { Episode } from '../../models/episode.model';
import { ShowService } from '../../Services/ShowService';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pip-pipe';


@Component({
  selector: 'app-episodes',
  imports: [
    FormsModule,
    RouterLink,
    DatePipe,
    RuntimeFormatPipe,
    ShortDescriptionPipe
  ],
  templateUrl: './episodes.html'
})
export class Episodes implements OnInit {

  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  episodes: Episode[] = [];

  selectedSeason = '';

  loading = false;
  errorMessage = '';

  showId = 0;

  ngOnInit(): void {

    this.showId = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(this.showId) || this.showId <= 0) {
      this.errorMessage = 'Invalid show ID.';
      return;
    }

    this.loadEpisodes();
  }

  loadEpisodes(): void {

    this.loading = true;

    this.showService.getEpisodesByShowId(this.showId).subscribe({

      next: (data) => {
        this.episodes = data;
        this.loading = false;
      },

      error: () => {
        this.errorMessage = 'Unable to load episodes.';
        this.loading = false;
      }

    });

  }

  get seasons(): number[] {
    return [...new Set(this.episodes.map(ep => ep.season))].sort((a, b) => a - b);
  }

  get filteredEpisodes(): Episode[] {

    if (!this.selectedSeason) {
      return this.episodes;
    }

    return this.episodes.filter(
      ep => ep.season === Number(this.selectedSeason)
    );

  }

}
