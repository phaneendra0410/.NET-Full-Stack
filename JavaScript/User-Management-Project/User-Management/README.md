# User Management Dashboard

A responsive user directory built with HTML, CSS and Vanilla JavaScript using the DummyJSON Users API.

## Run
1. Open this folder in VS Code.
2. Start Live Server using `index.html`.
3. Ensure internet access is available so the browser can call `https://dummyjson.com/users`.

## Features
- Fetches all users in batches using `limit=10` and `skip` parameters.
- Displays profile cards with avatar, name, age, gender, email, phone, address and company.
- Search by first or last name.
- Filter by gender, age and company department.
- Sort by first name or age.
- Client-side pagination with 10 users per page.
- User detail modal, refresh, loading, empty and error states.
- Summary counts for total users, gender and departments.

## Project structure
- `index.html` – dashboard structure
- `css/style.css` – responsive styling
- `js/script.js` – API integration and dashboard behavior

Data is provided by [DummyJSON](https://dummyjson.com/docs/users).
