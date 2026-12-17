
import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { Movie } from '../../models/movie.model';

import { MovieHighlight } from '../../directives/movie-highlight';
import { TrendingMovie } from '../../directives/trending-movie';

import { DiscountPipe } from '../../pipes/discount-pipe';
import { MovieDurationPipe } from '../../pipes/movie-duration-pipe';

@Component({
  selector: 'app-movie-card',
  standalone: true,

  imports: [
    CommonModule,
    MovieHighlight,
    TrendingMovie,
    DiscountPipe,
    MovieDurationPipe
  ],

  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCard {

  @Input() movie!: Movie;

  @Output() bookMovie = new EventEmitter<number>();

  bookTicket(): void {

    if (
      this.movie.status === 'Now Showing' &&
      this.movie.availableSeats > 0
    ) {

      this.bookMovie.emit(this.movie.id);

    }

  }

}
