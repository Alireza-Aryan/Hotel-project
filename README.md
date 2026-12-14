# Hotel Booking App

A hotel discovery and booking web application built with React. Users can explore hotels, search by destination and guest preferences, view hotel details, and save their favorite locations using an interactive map.

## Features

### Hotel Discovery

- Browse available hotels.
- Search hotels by destination.
- Filter hotels based on the number of guests.
- View detailed information about individual hotels.

### Interactive Map

- Explore locations using React Leaflet and OpenStreetMap.
- Detect the user's current location.
- View hotel locations on the map.
- Select locations directly on the map.

### Bookmark Management

- Add new bookmarks by selecting a location on the map.
- Automatically retrieve city and country information using reverse geocoding.
- View saved locations with country flags.
- Navigate to bookmarked locations on the map.
- Delete saved bookmarks.

### Authentication

- User login with demo credentials.
- Protected routes for bookmark-related pages.

## Tech Stack

- **React** – Building the user interface.
- **Vite** – Development environment and build tool.
- **React Router** – Client-side routing and navigation.
- **Axios** – Handling HTTP requests.
- **JSON Server** – Providing a local mock REST API.
- **React Leaflet** – Interactive maps.
- **OpenStreetMap** – Map tiles and geographic data.
- **BigDataCloud API** – Reverse geocoding for location information.
- **React Hot Toast** – Notifications and feedback.
- **date-fns** – Date utilities.
- **React Country Flag** – Displaying country flags.
- **Heroicons** – UI icons.

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the JSON Server

**Important:** Start the JSON Server before running the React application.

Open a terminal in the project directory and run:

```bash
npm run server
```

The local API will be available at:

```text
http://localhost:5000
```

### 4. Start the development server

Open a second terminal in the project directory and run:

```bash
npm run dev
```

Vite will start the application. Open the local URL displayed in your terminal (usually `http://localhost:5173`).

## Demo Login

Use the following credentials to access the application:

| Field    | Value            |
| -------- | ---------------- |
| Email    | `user@gmail.com` |
| Password | `1234`           |

**Note:** This is a demo authentication system with predefined credentials. It is not connected to a real authentication service.

## Available Scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run server`  | Starts the local JSON Server          |
| `npm run dev`     | Starts the Vite development server    |
| `npm run build`   | Builds the application for production |
| `npm run preview` | Previews the production build         |
| `npm run lint`    | Runs ESLint                           |

## Important Notes

- Make sure the JSON Server is running before using the application.
- Both servers must run simultaneously in separate terminals.
- The application uses a local JSON file as its data source.
- The map and reverse geocoding features require an internet connection.
- Authentication is implemented for demonstration purposes only.
