# Little Lemon — Front-End Developer Capstone

A table-booking web app for the Little Lemon restaurant in Chicago, built as the capstone project of the Meta Front-End Developer Professional Certificate on Coursera.

## Features

- Restaurant homepage with hero, weekly specials, customer testimonials and an about section
- Table booking form with date, time, number of guests and occasion
- Available booking times update when the date changes (via `fetchAPI`)
- Form validation with accessible, meaningful error messages
- Booking confirmation page after a successful reservation
- Responsive layout (CSS Grid and Flexbox) and semantic HTML
- Unit tests for the booking form and the app

## Tech stack

- React 18 (Create React App)
- React Router 6
- Jest and React Testing Library

## Getting started

```bash
npm install
npm start
```

Open http://localhost:3000 in the browser. The app reloads automatically when files change.

## Running the tests

```bash
npm test
```

## Project structure

- `src/App.js` — app shell, imports the styles
- `src/Main.js` — routing and booking-time state (useReducer)
- `src/api.js` — booking time API (`fetchAPI`, `submitAPI`), mirroring the course API
- `src/components/` — Nav, Header, Footer, Homepage, BookingForm, BookingPage, ConfirmedBooking and the homepage sections
- `src/images.js` — image URLs (Wikimedia Commons, freely licensed)
- `src/App.css` — styles following the Little Lemon brand style guide (primary green #495E57, primary yellow #F4CE14)

## Booking API

The app uses the booking API provided with the course (`fetchAPI` / `submitAPI` in `src/api.js`). `fetchAPI(date)` returns the available reservation times for the chosen date, and `submitAPI(formData)` confirms a booking. Both are also loaded from the course script in `public/index.html`.

## Image credits

Photography from Wikimedia Commons (freely licensed): Mediterranean culinary heritage (hero), Greek salad, bruschetta, lemon tart and the restaurant interior.

## License

This project was built for learning purposes as part of the Meta Front-End Developer Professional Certificate.
