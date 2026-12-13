# Student Portal – User Registration & Login

A responsive vanilla HTML, CSS and JavaScript practical demonstrating DOM manipulation, DOM events, Local Storage and Session Storage.

## Run the application
1. Open this folder in VS Code.
2. Use Live Server to open `register.html`.
3. Register a demo user, sign in, view the dashboard, and sign out.

## Structure
- `register.html`, `login.html`, `home.html`: application pages
- `css/style.css`: shared responsive styling
- `js/register.js`, `js/login.js`, `js/home.js`: page-specific logic

## Storage
- `studentPortalUsers` in Local Storage stores registered demo users.
- `studentPortalActiveUser` in Session Storage stores the active user's profile.

## Security note
This is a frontend learning exercise. Passwords are stored in plaintext in Local Storage to satisfy the practical requirement. Do not use real passwords or deploy this as production authentication. Real authentication requires a backend, password hashing and server-side session validation.
