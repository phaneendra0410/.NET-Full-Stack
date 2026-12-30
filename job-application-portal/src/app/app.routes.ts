import { ApplicationDetailsComponent } from './components/application-details/application-details';
import { ApplicationsComponent } from './components/applications/applications';
import { ApplyComponent } from './components/apply/apply';
import { HomeComponent } from './components/home/home';
import { Routes } from '@angular/router';


export const routes: Routes = [

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    component: HomeComponent
  },

  {
    path: 'apply',
    component: ApplyComponent
  },

  {
    path: 'applications',
    component: ApplicationsComponent
  },

  {
    path: 'applications/:id',
    component: ApplicationDetailsComponent
  },

  {
    path: '**',
    redirectTo: 'home'
  }

];
