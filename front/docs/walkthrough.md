# MES Front-End Application Walkthrough

## Overview

We have successfully created a modern, responsive MES front-end application using React 18 and Tailwind CSS. The application is designed to be served via nginx and communicates with a backend API.

## Features Implemented

### 1. Project Infrastructure

- **Vite & React 18**: High-performance build tool and framework
- **Tailwind CSS**: Custom MES-themed configuration with "Industrial Blue" and "Safety Orange"
- **Architectural Layers**: Separated Services, Components, Pages, and Utils
- **Environment Configuration**: Ready for both Development (`.env.development`) and Production (`.env.production`)

### 2. Core Pages

| Page          | Features                                                                      |
| ------------- | ----------------------------------------------------------------------------- |
| **Login**     | Secure authentication form, "Remember me", responsive layout                  |
| **Signup**    | Detailed registration with department selection, password strength validation |
| **Dashboard** | KPI Cards, Activity Feed, Sidebar Navigation, User Profile                    |

### 3. Key Components

- **Auth Service**: Manages JWT tokens, login/logout logic, and mock data fallback
- **Protected Route**: Route guard that redirects unauthenticated users to login
- **UI Components**: Reusable `Button`, `Input`, `Card`, `Navbar`, `Sidebar`

## How to Run

### Development Mode

```bash
cd front
npm install
npm run dev
```

Access the application at `http://localhost:5173`

### Production Build

```bash
npm run build
```

This will generate a `dist` folder containing static files optimized for production.

### Deployment (nginx)

To deploy on nginx, point your nginx root to the `dist` folder:

```nginx
server {
    listen 80;
    server_name your-mes-domain.com;
    root /path/to/front/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend-server:8080;
    }
}
```

## Architecture Notes

- **API Communication**: All API calls are routed through `src/services/api.js` using Axios interceptors to attach the JWT token automatically.
- **Mock Data**: The application currently mocks API responses if the backend is unreachable (404 status), so you can demo the UI immediately.
- **State Management**: Uses React local state and Context (via Router) for simplicity.

## Next Steps

1. Connect to real Backend APIs by updating `.env.development` or `.env.production`.
2. Implement actual chart libraries (e.g., Recharts) replacing the placeholder in Dashboard.
3. Build out the "Production", "Quality", and "Inventory" placeholder pages.
