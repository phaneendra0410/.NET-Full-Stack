import { Routes } from '@angular/router';

import { Header } from './components/header/header';
import { Login } from './components/login/login';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { EmployeeDashboard } from './components/employee-dashboard/employee-dashboard';
import { EmployeeList } from './components/employee-list/employee-list';
import { Unauthorized } from './components/unauthorized/unauthorized';
import { authGuard, roleGuard } from './guards/auth-guard';



export const routes: Routes = [

  {
    path: 'login',
    component: Login
  },

  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN']
    }
  },

  {
    path: 'admin/employees',
    component: EmployeeList,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN']
    }
  },

  {
    path: 'employee/dashboard',
    component: EmployeeDashboard,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['EMPLOYEE']
    }
  },

  {
    path: 'unauthorized',
    component: Unauthorized
  },

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
