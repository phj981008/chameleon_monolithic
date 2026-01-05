# Implementation Plan: MES Front-End Application

## Overview

This plan outlines the implementation of a Manufacturing Execution System (MES) front-end application using React and Tailwind CSS. The application will include login, signup, and main dashboard pages, designed to be served via nginx and communicate with backend APIs.

## User Review Required

> [!IMPORTANT]
> **Technology Stack Confirmation**
>
> - Using **Vite** for React project scaffolding (faster than Create React App)
> - Using **React Router v6** for routing
> - Using **Axios** for HTTP requests
> - All API calls will be made to a backend server (endpoints will be configurable)

> [!IMPORTANT]
> **API Endpoint Configuration**
>
> - The implementation will include placeholder API endpoints that need to be configured to match your backend
> - Default configuration will assume `http://localhost:8080/api` as the base URL
> - Please confirm if this matches your backend setup or provide the correct base URL

## Proposed Changes

### Project Setup

#### [NEW] [package.json](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/package.json)

- React 18+ with Vite build tool
- Dependencies: react-router-dom, axios, tailwindcss, postcss, autoprefixer
- Scripts: dev, build, preview, lint

#### [NEW] [vite.config.js](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/vite.config.js)

- Vite configuration with React plugin
- Build output directory configuration
- Development server settings

#### [NEW] [tailwind.config.js](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/tailwind.config.js)

- Custom MES color scheme (industrial blues, safety orange, status colors)
- Typography settings with Inter font
- Responsive breakpoints

#### [NEW] [postcss.config.js](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/postcss.config.js)

- PostCSS configuration for Tailwind CSS

---

### Core Application Files

#### [NEW] [index.html](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/index.html)

- HTML entry point
- Meta tags for responsiveness
- Google Fonts import (Inter)
- Root div for React mounting

#### [NEW] [src/main.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/main.jsx)

- React entry point
- Router provider setup

#### [NEW] [src/App.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/App.jsx)

- Main application component
- Route configuration
- Protected route wrapper for authenticated pages

#### [NEW] [src/index.css](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/index.css)

- Tailwind CSS directives
- Custom global styles
- MES-specific utility classes

---

### API Service Layer

#### [NEW] [src/services/api.js](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/services/api.js)

- Axios instance configuration
- Request/response interceptors for token management
- Error handling middleware
- Base URL configuration (environment-based)

#### [NEW] [src/services/auth.service.js](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/services/auth.service.js)

- `login(credentials)` - POST to /api/auth/login
- `register(userData)` - POST to /api/auth/register
- `logout()` - Clear local storage and tokens
- `getCurrentUser()` - Retrieve stored user data
- Token storage and retrieval utilities

#### [NEW] [src/services/dashboard.service.js](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/services/dashboard.service.js)

- `getStats()` - GET /api/dashboard/stats (KPI data)
- `getActivity()` - GET /api/dashboard/activity (recent activities)

---

### Shared Components

#### [NEW] [src/components/Button.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/components/Button.jsx)

- Reusable button component
- Variants: primary, secondary, danger, outline
- Loading state support
- Icon support

#### [NEW] [src/components/Input.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/components/Input.jsx)

- Reusable input component
- Types: text, email, password, select
- Error state and message display
- Label support

#### [NEW] [src/components/Card.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/components/Card.jsx)

- Card container for dashboard KPIs
- Header, body, footer sections
- Customizable styling

#### [NEW] [src/components/Navbar.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/components/Navbar.jsx)

- Top navigation bar
- MES logo/branding
- User profile dropdown
- Logout functionality

#### [NEW] [src/components/Sidebar.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/components/Sidebar.jsx)

- Side navigation menu
- Menu items: Dashboard, Production, Quality, Inventory, Reports
- Active state highlighting
- Responsive mobile menu

#### [NEW] [src/components/ProtectedRoute.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/components/ProtectedRoute.jsx)

- Route wrapper for authentication check
- Redirect to login if not authenticated

---

### Page Components

#### [NEW] [src/pages/Login.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/pages/Login.jsx)

- Login form with email and password fields
- Form validation (required fields, email format)
- Submit to backend API via auth service
- Error message display
- Link to signup page
- MES branding and styling

#### [NEW] [src/pages/Signup.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/pages/Signup.jsx)

- Registration form with:
  - Full name, email, username
  - Password with strength indicator
  - Confirm password
  - Company/department field
  - Terms acceptance checkbox
- Form validation (all fields, password match, email format)
- Submit to backend API via auth service
- Success/error message display
- Link to login page

#### [NEW] [src/pages/Dashboard.jsx](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/pages/Dashboard.jsx)

- Main dashboard layout with Navbar and Sidebar
- Welcome section with user name
- KPI cards grid:
  - Production Status (with progress indicator)
  - Quality Metrics (percentage)
  - Equipment Status (online/offline count)
  - Active Orders (number)
- Recent activity feed (list of events)
- Loading states while fetching data
- Error handling for API failures

---

### Utility Files

#### [NEW] [src/utils/validators.js](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/src/utils/validators.js)

- Email validation
- Password strength validation
- Required field validation
- Form validation helpers

#### [NEW] [.env.development](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/.env.development)

- Development environment variables
- `VITE_API_BASE_URL=http://localhost:8080/api`

#### [NEW] [.env.production](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/.env.production)

- Production environment variables
- `VITE_API_BASE_URL=/api` (relative URL for nginx)

#### [NEW] [.gitignore](file:///c:/phj/20.Develop/10.Projects/chameleon_monolithic/front/.gitignore)

- Node modules, build output, environment files

---

## Verification Plan

### Automated Tests

1. **Build verification**

   ```bash
   cd front
   npm install
   npm run build
   ```

   - Verify no build errors
   - Check output bundle size is reasonable

2. **Development server**
   ```bash
   npm run dev
   ```

   - Verify server starts successfully
   - Access application at http://localhost:5173

### Manual Verification

#### Login Page Testing

1. Navigate to http://localhost:5173
2. Verify login page displays correctly
3. Test form validations:
   - Submit with empty fields (should show errors)
   - Submit with invalid email format (should show error)
4. Test "Sign Up" link navigation
5. Verify responsive design on mobile viewport

#### Signup Page Testing

1. Navigate to signup page
2. Test form validations:
   - All required field validations
   - Password strength requirements
   - Password confirmation match
   - Email format validation
3. Test "Login" link navigation
4. Verify responsive design on mobile viewport

#### Dashboard Page Testing

1. After successful login (or by manually adding token to localStorage)
2. Navigate to dashboard
3. Verify layout:
   - Navbar displays with logo and user menu
   - Sidebar shows navigation items
   - KPI cards display correctly
   - Activity feed renders
4. Test navigation:
   - Click sidebar menu items
   - Test user dropdown menu
   - Test logout functionality
5. Verify responsive design:
   - Mobile: hamburger menu for sidebar
   - Tablet: grid layout adjusts
   - Desktop: full layout

#### Cross-Browser Testing

- Test on Chrome, Firefox, Safari (if available)
- Verify consistent styling and functionality

#### API Integration Testing (with backend)

Once backend is available:

1. Configure correct API base URL in `.env.development`
2. Test actual login flow with real credentials
3. Test signup with real data
4. Verify dashboard loads real KPI data
5. Verify error handling for failed API calls
6. Test token refresh mechanism

### Build for Production

```bash
npm run build
```

- Verify `dist` folder is created
- Check that assets are optimized
- Prepare for nginx deployment

## Notes

- All API endpoints are currently configured as placeholders
- Mock data is used in dashboard until backend is connected
- The application uses localStorage for token storage (can be changed to httpOnly cookies based on backend support)
- Production build will be ready for nginx deployment with static file serving
