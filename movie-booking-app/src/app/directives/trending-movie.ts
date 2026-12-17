
import {
  Directive,
  Input,
  HostBinding
} from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
  standalone: true
})
export class TrendingMovie {

  @Input() appTrendingMovie = 0;

  @HostBinding('style.border')
  get trendingBorder() {
    return this.appTrendingMovie >= 8.5
      ? '3px solid #f59e0b'
      : '1px solid #dee2e6';
  }

}
