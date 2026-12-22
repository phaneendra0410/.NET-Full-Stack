# Hospital Appointment Booking Application

Angular standalone-components project implementing the supplied hospital appointment assignment.

## Requirements

- Node.js 22.22.3+ or 24.15.0+ (recommended: Node 24 LTS)
- npm

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Build

```bash
npm run build
```

## Features

- Home and Appointments routes, with a shared responsive header and footer.
- Bootstrap 5.3.9 styling and Bootstrap Icons.
- Template-driven appointment form with required, minlength, email, pattern, min/max and date validations.
- Department-dependent static doctor choices.
- Parent/child communication using `@Input()`, `@Output()` and `EventEmitter`.
- Appointment search and department filtering.
- Cancellation and live summary counts.
- Parent access to child form methods with `@ViewChild()` for reset and focus.
- Appointment data is held in memory only; refreshing the page clears it (no backend/database is included).

## Project structure

- `src/app/Models/appointment.ts` – appointment interface and status type.
- `src/app/Components/header` – shared navigation.
- `src/app/Components/home` – home page.
- `src/app/Components/appointments` – parent component and appointment state.
- `src/app/Components/appointments-form` – template-driven booking form.
- `src/app/Components/appointments-list` – search/filter and card collection.
- `src/app/Components/appointment-card` – reusable appointment card.
- `src/app/Components/appointment-summary` – live summary cards.
- `src/app/Components/footer` – shared footer.
