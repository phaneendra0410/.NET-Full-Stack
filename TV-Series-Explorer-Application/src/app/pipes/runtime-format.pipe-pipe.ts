import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat',
  standalone: true
})
export class RuntimeFormatPipe implements PipeTransform {

  transform(value: number | null): string {

    if (value == null || value < 0) {
      return 'Not Available';
    }

    const hours = Math.floor(value / 60);
    const minutes = value % 60;

    if (hours === 0) return `${minutes} mins`;

    if (minutes === 0) {
      return `${hours} ${hours === 1 ? 'hr' : 'hrs'}`;
    }

    return `${hours} hr ${minutes} mins`;
  }
}
