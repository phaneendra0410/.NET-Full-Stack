import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  imports: [ Header,Footer,RouterOutlet, RouterLink ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('student-management');
}
