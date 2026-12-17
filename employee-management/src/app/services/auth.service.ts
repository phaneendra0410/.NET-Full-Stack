import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Static credentials
  private users = [
    {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'ADMIN'
    },
    {
      email: 'employee@gmail.com',
      password: 'Employee@123',
      role: 'EMPLOYEE'
    }
  ];

  // Login functionality
  login(email: string, password: string): boolean {

    const user = this.users.find(
      u => u.email === email && u.password === password
    );

    if (user) {

      localStorage.setItem('loggedUser', JSON.stringify({
        email: user.email,
        role: user.role
      }));

      return true;
    }

    return false;
  }

  // Get logged-in user
  getUser() {

    const user = localStorage.getItem('loggedUser');

    return user ? JSON.parse(user) : null;
  }

  // Check authentication
  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  // Get logged-in role
  getRole(): string | null {

    const user = this.getUser();

    return user ? user.role : null;
  }

  // Logout functionality
  logout(): void {

    localStorage.removeItem('loggedUser');
  }
}
