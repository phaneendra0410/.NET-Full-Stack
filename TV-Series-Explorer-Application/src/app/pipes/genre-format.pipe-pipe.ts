import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'genreFormat',
  standalone: true
})
export class GenreFormatPipe implements PipeTransform {

  transform(value: string[] | null): string {

    if (!value || value.length === 0) {
      return 'No Genres';
    }

    return value.join(' | ');
  }
}
