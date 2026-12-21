import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';


import { Show } from '../../models/show.model';
import { SearchResult } from '../../models/search-result.model';
import { ShowCard } from '../show-card/show-card';
import { ShowService } from '../../Services/ShowService';

@Component({
  selector: 'app-shows',
  imports: [FormsModule, ShowCard],
  templateUrl: './shows.html'
})
export class Shows implements OnInit {

  private showService = inject(ShowService);

  allShows: Show[] = [];
  searchResults: Show[] = [];

  searchText = '';
  language = '';
  genre = '';
  status = '';
  rating = '';

  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadShows();
  }

  loadShows(): void {

    this.loading = true;
    this.errorMessage = '';

    this.showService.getAllShows().subscribe({

      next: (data) => {
        this.allShows = data;
        this.loading = false;
      },

      error: () => {
        this.errorMessage = 'Unable to load TV shows. Please try again.';
        this.loading = false;
      }

    });
  }

  searchShows(): void {

    const query = this.searchText.trim();

    if (!query) {
      this.searchResults = [];
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.showService.searchShows(query).subscribe({

      next: (data: SearchResult[]) => {
        this.searchResults = data.map(item => item.show);
        this.loading = false;
      },

      error: () => {
        this.errorMessage = 'Search failed. Please try again.';
        this.loading = false;
      }

    });
  }

  get sourceShows(): Show[] {
    return this.searchText.trim()
      ? this.searchResults
      : this.allShows;
  }

  get languages(): string[] {
    return [...new Set(this.allShows
      .map(show => show.language)
      .filter((language): language is string => !!language))];
  }

  get genres(): string[] {
    return [...new Set(this.allShows.flatMap(show => show.genres))];
  }

  get filteredShows(): Show[] {

    return this.sourceShows.filter(show => {

      const languageMatch =
        !this.language || show.language === this.language;

      const genreMatch =
        !this.genre || show.genres.includes(this.genre);

      const statusMatch =
        !this.status || show.status === this.status;

      const rating = show.rating?.average;

      const ratingMatch =
        !this.rating ||
        (this.rating === 'high' && rating != null && rating >= 8) ||
        (this.rating === 'medium' && rating != null && rating >= 6 && rating < 8) ||
        (this.rating === 'low' && rating != null && rating < 6);

      return languageMatch && genreMatch && statusMatch && ratingMatch;

    });

  }

  clearFilters(): void {
    this.searchText = '';
    this.language = '';
    this.genre = '';
    this.status = '';
    this.rating = '';
    this.searchResults = [];
  }

}
