import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { Appointments } from './Components/appointments/appointments';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: Home, title: 'Home | Manipal Care' },
  { path: 'appointments', component: Appointments, title: 'Appointments | Manipal Care' },
  { path: '**', redirectTo: 'home' },
];
