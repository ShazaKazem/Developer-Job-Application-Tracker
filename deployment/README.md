# DevTrack – Deployment Guide

## 1. Project Overview

DevTrack is a Developer Job Application Tracker designed to help users manage their job search process. It provides a centralized platform for tracking job applications, managing saved opportunities, and monitoring application progress.

## 2. Project Structure

The project consists of two main components:

- **Frontend:** React 19 application built using Vite.
- **Backend:** Node.js application using JSON Server as a REST API.

## 3. Prerequisites

Before running the project, make sure you have installed:

- Node.js (compatible with the project dependencies).
- npm.
- Git.

## 4. Backend Setup

1. Open a terminal in the project root.
2. Navigate to the backend directory:

   ```bash
   cd backend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the backend server locally:

   ```bash
   npm run server
   ```

5. The API will be available at:

   `http://localhost:3001`

## 5. Frontend Setup

1. Open another terminal in the project root.
2. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed by Vite in your browser.

## 6. Environment Configuration

The frontend supports configuring the backend API URL through a Vite environment variable.

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_BASE_URL=http://localhost:3001
```

For a hosted backend, replace the value with the deployed API URL.

## 7. Build and Testing

To create a production frontend build:

```bash
cd frontend
npm run build
```

To run the frontend automated tests:

```bash
npm test
```

The current automated test suite contains 19 tests covering authentication services, saved job services, and custom hooks.

## 8. Deployment Status

The deployment configuration is being prepared.

- Frontend hosting: Pending.
- Backend hosting: Pending.
- Production API URL: Not configured yet.

The project has been prepared for deployment, but a publicly accessible production deployment has not yet been confirmed.

## 9. Notes

The current backend uses JSON Server with a local `db.json` file. Persistent storage should be configured before relying on the hosted application for permanent user data.

