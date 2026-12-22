# MyBnB – holiday rental marketplace

A full-stack Airbnb-style app: browse and filter stays, view photo galleries, request bookings, leave reviews, and list or edit your own property.

**Live demo:** https://mybnb-react.onrender.com
Demo host login: `demo@mybnb.app` / `mybnb-demo`

> Hosted on Render's free tier. The first load after a quiet spell can take up to a minute while the API wakes up.

## Features
- Filter by location, rooms and maximum price; sort by price; search by name
- Listing pages with a clickable photo gallery, host profile and reviews
- Sign up, log in and log out with session cookies (Passport.js)
- Booking requests and thumbs-up/down reviews for logged-in guests
- Hosts can create, edit and delete their own listings

## Stack
React 18 · React Router · Axios · Bootstrap 5 — API: Node.js, Express, MongoDB (Mongoose), Passport, bcrypt ([mybnb-api](https://github.com/salmankhawar/mybnb-api))

## Run locally
```
npm install
REACT_APP_API_URL=http://localhost:4000 npm start
```
