# URL Shortener

A full-stack URL shortening web application built with Node.js, Express, MongoDB, and EJS. It allows users to register, log in, generate compact short links, manage their own shortened URLs through a server-rendered dashboard, and track click analytics.

## Features

- **User Authentication & Authorization:** Sign up and log in using stateful/stateless session management (`service` + `middlewares`) so each user manages their own links.
- **Short URL Generation:** Converts long URLs into unique short IDs and maps them to the authenticated user.
- **Fast Redirection:** Redirects visitors from `/:shortId` to the original destination URL.
- **Click Analytics:** Records visit timestamps and displays total click counts per link.
- **Server-Side Rendered UI:** Clean, responsive interface built with EJS templates (`views/`).

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Templating Engine:** EJS
- **Authentication:** JWT / Cookie-based session middleware

## Project Structure

```text
URL-Shortener/
├── controllers/       # Business logic for URLs, analytics, and user auth
├── middlewares/       # Authentication and route protection guards
├── models/            # Mongoose schemas (User, URL, visit history)
├── routes/            # Express routes (URL API, user auth, static/view routes)
├── service/           # Token/session generation and verification helpers
├── views/             # EJS templates (home dashboard, login, signup)
├── connect.js         # MongoDB connection setup
├── index.js           # Express app configuration & entry point
└── package.json       # Project metadata and dependencies
