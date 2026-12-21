import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Show } from '../../models/show.model';
import { RatingStatusPipe } from '../../pipes/rating-status.pipe-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe-pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe-pipe';



@Component({
  selector: 'app-show-card',
  imports: [
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe
  ],
  templateUrl: './show-card.html'
})
export class ShowCard {
  @Input({ required: true }) show!: Show;
}
