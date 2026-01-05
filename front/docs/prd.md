# MES Front-End Application - Product Requirements Document (PRD)

## 1. Overview

This document outlines the requirements for developing a Manufacturing Execution System (MES) front-end application using React and Tailwind CSS, to be served via nginx and connected to backend APIs.

## 2. Objectives and Key Results (OKR)

### Objective: Build a modern, responsive MES front-end application

- **KR1**: Deliver login, signup, and main dashboard pages by initial release
- **KR2**: Achieve 100% mobile responsiveness for all pages
- **KR3**: Implement clean API integration architecture for backend communication
- **KR4**: Follow MES industry-standard UI/UX patterns

## 3. Technical Stack

### Core Technologies

- **Framework**: React 18+ (via Vite)
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **HTTP Client**: Axios for API calls
- **Deployment**: nginx (static file serving)

### Project Structure

```
front/
├── public/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components (Login, Signup, Dashboard)
│   ├── services/       # API service layer
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 4. Feature Requirements

### 4.1 Login Page

**Purpose**: Authenticate users to access the MES system

**Features**:

- Username/email input field
- Password input field (with show/hide toggle)
- "Remember Me" checkbox
- Login button
- Link to signup page
- Forgot password link (placeholder)
- Error message display for failed authentication

**API Integration**:

- `POST /api/auth/login` - Submit credentials
- Receive and store JWT token

**Validation**:

- Required field validation
- Email format validation
- Display server-side validation errors

### 4.2 Signup/Registration Page

**Purpose**: Allow new users to create MES accounts

**Features**:

- Full name input
- Email input
- Username input
- Password input (with strength indicator)
- Confirm password input
- Company/Department selection
- Terms and conditions checkbox
- Signup button
- Link to login page

**API Integration**:

- `POST /api/auth/register` - Create new user account

**Validation**:

- All fields required
- Email format validation
- Password strength requirements (min 8 chars, uppercase, lowercase, number)
- Password match validation
- Unique username/email (server-side)

### 4.3 Main Dashboard Page

**Purpose**: Central hub for MES operations and monitoring

**Features**:

- Top navigation bar with:
  - MES logo
  - User profile dropdown
  - Notifications icon
  - Logout button
- Sidebar navigation:
  - Dashboard (home)
  - Production (placeholder)
  - Quality Control (placeholder)
  - Inventory (placeholder)
  - Reports (placeholder)
- Main content area:
  - Welcome message with user name
  - Key Performance Indicators (KPI) cards:
    - Production status
    - Quality metrics
    - Equipment status
    - Active orders
  - Recent activity feed
  - Quick action buttons

**API Integration**:

- `GET /api/dashboard/stats` - Fetch KPI data
- `GET /api/dashboard/activity` - Fetch recent activities

## 5. Design Guidelines

### Color Scheme (MES Industry Standard)

- **Primary**: Industrial blue (#1E40AF, #3B82F6)
- **Secondary**: Safety orange (#F97316)
- **Success**: Green (#10B981)
- **Warning**: Amber (#F59E0B)
- **Danger**: Red (#EF4444)
- **Neutral**: Gray scale (#F3F4F6, #6B7280, #1F2937)

### Typography

- **Font**: Inter (from Google Fonts)
- **Headings**: Bold, clear hierarchy
- **Body**: Regular weight, 16px base size

### UI Patterns

- Clean, modern interface
- Card-based layouts for data sections
- Consistent button styles
- Form inputs with clear labels
- Responsive grid layouts
- Toast notifications for user feedback

## 6. Non-Functional Requirements

### Performance

- Initial page load < 2 seconds
- Smooth transitions and animations
- Optimized bundle size

### Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly UI elements on mobile

### Security

- Store JWT tokens securely (httpOnly cookies or secure localStorage)
- Implement protected routes
- Sanitize user inputs
- HTTPS only in production

### Accessibility

- ARIA labels for screen readers
- Keyboard navigation support
- Sufficient color contrast ratios

## 7. API Service Architecture

### Base Configuration

```javascript
// services/api.js
- Base URL configuration (environment-based)
- Request/response interceptors
- Error handling
- Token management
```

### Service Modules

```javascript
// services/auth.service.js
-login(credentials) -
  register(userData) -
  logout() -
  refreshToken() -
  // services/dashboard.service.js
  getStats() -
  getActivity();
```

## 8. User Flows

### Login Flow

1. User navigates to root URL
2. Redirect to login page (if not authenticated)
3. User enters credentials
4. Submit form → API call
5. On success: Store token → Redirect to dashboard
6. On failure: Display error message

### Signup Flow

1. User clicks "Sign Up" from login page
2. User fills registration form
3. Form validation (client-side)
4. Submit form → API call
5. On success: Show success message → Redirect to login
6. On failure: Display validation errors

### Dashboard Access Flow

1. User accesses dashboard URL
2. Check authentication status
3. If authenticated: Load dashboard data via API
4. If not authenticated: Redirect to login
5. Display KPIs and recent activity

## 9. Future Enhancements (Out of Scope for Initial Release)

- Production line monitoring
- Real-time quality control metrics
- Inventory management interface
- Advanced reporting and analytics
- Multi-language support
- Dark mode toggle
- Role-based access control (RBAC)

## 10. Success Criteria

- All three pages (login, signup, dashboard) are fully functional
- Responsive design works on mobile, tablet, and desktop
- API integration is properly configured
- Code is clean, maintainable, and well-documented
- Build process produces optimized production bundle
