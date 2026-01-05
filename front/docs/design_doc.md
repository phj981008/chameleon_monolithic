# Technical Design Document: MES Front-End Application

## 1. Introduction

This document details the technical design and architectural decisions for the MES (Manufacturing Execution System) front-end application.

## 2. System Architecture

### 2.1 High-Level Overview

- **Client**: Single Page Application (SPA) built with React.
- **Server**: Nginx (serving static content).
- **API**: RESTful API (backend service).

### 2.2 Component Architecture

- **Presentation Layer**: React Components (Pages, Reusable UI Components).
- **State Management**: React Context / Hooks.
- **Service Layer**: Axios interceptors for HTTP requests and Auth token management.

### 2.3 Data Flow

1. User interaction triggers Component event.
2. Component calls Service function.
3. Service executes HTTP request (Axios).
4. Response updates Component State.

## 3. Detailed Design

### 3.1 Authentication & Authorization

- **Strategy**: JWT (JSON Web Token).
- **Storage**: `localStorage` (chosen for simplicity in MVP, upgradeable to httpOnly cookie).
- **Flow**:
  - Login: POST credentials -> Receive Token -> Store Token -> Set Global User State.
  - API Calls: Interceptor attaches `Authorization: Bearer <token>`.
  - Logout: Clear Token -> Reset State -> Redirect to Login.

### 3.2 Directory Structure

```
src/
  components/    # Shared molecules/atoms (Button, Input, Card)
  pages/         # View logic (Login, Dashboard)
  services/      # Business logic & API adapters
  utils/         # Helpers (validators, formatters)
```

### 3.3 UI/UX Design System

- **Framework**: Tailwind CSS.
- **Theme**:
  - `mes-blue`: Primary action color.
  - `mes-orange`: Attention/Warning color.
- **Responsiveness**: Mobile-first approach using Tailwind breakpoints (`sm`, `md`, `lg`).

## 4. Security Considerations

- **XSS Prevention**: React automatically escapes content.
- **CSRF**: Standard tokens (future implementation if using cookies).
- **Sensitive Data**: No business logic secrets stored in client code.

## 5. Deployment Strategy

- **Build**: `vite build` produces optimized static assets in `dist/`.
- **Hosting**: Nginx container or server block.
- **Configuration**: Runtime environment variables handling via placeholder replacement or build-time injection.
