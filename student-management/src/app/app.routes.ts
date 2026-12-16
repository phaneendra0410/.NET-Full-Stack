import { Routes } from '@angular/router';
import { About } from './about/about';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Home } from './home/home';
import { StudentCard } from './student-card/student-card';
import { StudentDetails } from './student-details/student-details';
import { Students } from './students/students';

export const routes: Routes = [
  {path:"about", component:About},
  {path:"footer", component:Footer},
  {path:"header", component:Header},
  {path:"home", component:Home},
  {path:"studentcard", component:StudentCard},
  {path:"studentdetails", component:StudentDetails},
  {path:"students", component:Students}
];
