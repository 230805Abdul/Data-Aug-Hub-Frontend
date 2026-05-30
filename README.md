# DataAugHub Frontend

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [API Integration](#api-integration)
- [Authentication](#authentication)
- [Routes](#routes)
- [License](#license)
- [Authors](#authors)

---

## About

**DataAugHub Frontend** is a modern React application that provides an intuitive interface for data augmentation and dataset management. Built with React 19 and Vite, it offers a fast, responsive, and user-friendly experience for managing datasets and applying augmentation techniques.

---

## Features

### User Interface
- **Modern Design** - Clean, responsive interface with Inter font family
- **Dark Theme** - Professional color scheme with #94C5CC accent colors
- **Responsive Layout** - Mobile-first design that scales from 320px to 4K
- **Interactive Elements** - Smooth hover effects and transitions

### Authentication & User Management
- User registration with email verification
- Secure login/logout functionality
- Password reset and recovery via email
- Resend verification email option
- Profile management with password update
- Protected and public routes with token validation

### Dashboard
- Real-time statistics overview
- Dataset and augmentation metrics
- Storage usage tracking
- Quick action cards
- Activity history

### Dataset Management
- Upload datasets (ZIP files with multiple formats: images, CSV, JSON, text, audio)
- View and manage personal datasets in dedicated My Datasets page
- Browse public datasets from internal, Kaggle, and UCI sources
- Download datasets
- Delete datasets with confirmation
- Filter by data type, category, and source
- Search functionality with real-time filtering
- Smart file size display (B/KB/MB based on size)

### Data Augmentation
- Create custom augmentation pipelines
- Select from 28+ augmentation techniques (image, text, audio)
- Configure parameters for each technique
- Apply multiple techniques sequentially
- Real-time progress tracking
- Download augmented results
- Submit feedback for completed augmentations (rating, comments, suggestions)
- View augmentation history with status filters

### Additional Pages
- Home page with feature highlights
- Contact page with FAQ and support information
- Forgot Password and Reset Password pages
- Email verification page
- Comprehensive error handling with contextual messages
- Loading states with partial page updates (no full page reloads on search)
- Success feedback and notifications

---

## Tech Stack

### Core Technologies
- **React 19** - Latest React with concurrent features
- **Vite 6.x** - Next-generation frontend tooling
- **React Router DOM 7.x** - Client-side routing
- **Context API** - Global state management

### UI & Styling
- **Inline Styles** - Component-scoped styling
- **Font Awesome 6.x** - Icon library
- **Responsive Design** - CSS clamp() for fluid typography

### HTTP & API
- **Axios** - Promise-based HTTP client
- **Request Interceptors** - Automatic token management
- **Error Handling** - Centralized error responses

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Tailwind CSS** - Utility-first CSS framework

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.x or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Git** - [Download](https://git-scm.com/)
- **DataAugHub Backend** running on http://localhost:5000

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/mwasifshkeel/dataaughub-frontend.git
cd dataaughub-frontend
```

### 2. Install Dependencies
```bash
npm install
```

Or using yarn:

```bash
yarn install
```

### 3. Create Environment File

Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Or create manually:

```bash
touch .env
```

---

## Configuration

Edit the `.env` file with your configuration:

```env
# Backend API Configuration
VITE_API_URL=http://localhost:5000/api/v1

# Optional: Production API URL
# VITE_API_URL=https://api.dataaughub.com/api/v1
```

---

## Running the Application

### Development Mode (with hot reload)
```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Open Application

Navigate to:
```
http://localhost:5173
```

---

## Project Structure

```
dataaughub-frontend/
├── public/                  # Static assets
│   ├── favicon.ico
│   └── _redirects          # Netlify SPA routing configuration
├── src/
│   ├── assets/             # Images, logos, icons
│   │   └── logo.svg
│   ├── components/         # Reusable UI components
│   │   ├── Footer.jsx      # Footer navigation
│   │   ├── Layout.jsx      # Main layout wrapper
│   │   ├── Sidebar.jsx     # Collapsible sidebar with hover expansion
│   │   ├── PrimaryButton.jsx   # Reusable button component
│   │   ├── SecondaryButton.jsx # Reusable button component
│   │   ├── PrivateRoute.jsx # Protected route wrapper
│   │   ├── PublicRoute.jsx  # Public route wrapper
│   │   └── index.js        # Component exports
│   ├── context/            # React Context providers
│   │   ├── AuthContext.jsx # Authentication context
│   │   ├── auth-context.js # Auth context definition
│   │   ├── useAuth.js      # useAuth hook
│   │   └── index.js        # Context exports
│   ├── hooks/              # Custom React hooks
│   │   ├── useFetch.js     # Data fetching hook
│   │   └── index.js        # Hook exports
│   ├── pages/              # Page components
│   │   ├── Home.jsx        # Landing page
│   │   ├── Login.jsx       # Login page
│   │   ├── Register.jsx    # Registration page with email verification
│   │   ├── ForgotPassword.jsx  # Password reset request
│   │   ├── ResetPassword.jsx   # Password reset with token
│   │   ├── VerifyEmail.jsx     # Email verification handler
│   │   ├── Dashboard.jsx   # User dashboard with stats
│   │   ├── Datasets.jsx    # Public datasets (internal + external)
│   │   ├── MyDatasets.jsx  # User's uploaded datasets
│   │   ├── UploadDataset.jsx # Dataset upload
│   │   ├── Augmentations.jsx # Augmentation listing with feedback
│   │   ├── CreateAugmentation.jsx # Create augmentation
│   │   ├── Profile.jsx     # User profile with password change
│   │   ├── Contact.jsx     # Contact page
│   │   └── index.js        # Page exports
│   ├── services/           # API service layer
│   │   ├── api.js          # Axios instance & interceptors
│   │   ├── authService.js  # Authentication API calls
│   │   ├── datasetService.js # Dataset API calls
│   │   ├── augmentationService.js # Augmentation API calls
│   │   ├── userService.js  # User API calls
│   │   ├── feedbackService.js # Feedback API calls
│   │   └── index.js        # Service exports
│   ├── utils/              # Utility functions
│   │   ├── helpers.js      # Helper functions (file size formatting, etc.)
│   │   └── index.js        # Utility exports
│   ├── App.css             # Global styles
│   ├── App.jsx             # Main App component with routes
│   ├── index.css           # Root styles
│   └── main.jsx            # Application entry point
├── .env                    # Environment variables
├── .env.example            # Environment template
├── .gitignore              # Git ignore rules
├── eslint.config.js        # ESLint configuration
├── index.html              # HTML entry point
├── package.json            # Dependencies & scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── vite.config.js          # Vite configuration
├── README.md               # This file
├── DOCUMENTATION.md        # Detailed documentation
└── LICENSE                 # License file
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

---

## API Integration

### Base URL
```
http://localhost:5000/api/v1
```

### Features
- **Axios Instance** - Centralized HTTP client configuration
- **Automatic Token Management** - JWT tokens attached to requests
- **Request Interceptors** - Add auth headers automatically
- **Response Interceptors** - Handle errors globally
- **Cookie Support** - Maintain session state
- **Error Handling** - Consistent error responses

### Service Layer Structure
All API calls are organized in `src/services/`:
- `authService.js` - Login, register, logout, password management, email verification
- `datasetService.js` - Upload, list, download, delete datasets (user's and public)
- `augmentationService.js` - Create, list, download, delete augmentations
- `userService.js` - Profile updates, dashboard data, user management
- `feedbackService.js` - Submit, view, update, delete feedback for augmentations

---

## Authentication

### Authentication Flow
1. User logs in via `/login`
2. Backend returns JWT token
3. Token stored in `localStorage`
4. Token sent with every API request via interceptor
5. Protected routes check authentication status

### Implementation
- **JWT Tokens** - Stored in `localStorage`
- **AuthContext** - Global authentication state
- **useAuth Hook** - Access auth state in components
- **PrivateRoute** - Wrapper for protected pages
- **PublicRoute** - Wrapper for login/register pages
- **Auto Redirect** - Logged-in users redirected from public pages

---

## Routes

### Public Routes
| Path | Component | Description |
|------|-----------|-------------|
| `/` | Home | Landing page with features |
| `/login` | Login | User login page |
| `/register` | Register | User registration page |
| `/forgot-password` | ForgotPassword | Request password reset |
| `/reset-password/:token` | ResetPassword | Reset password with token |
| `/verify-email/:token` | VerifyEmail | Email verification handler |
| `/contact` | Contact | Contact page with FAQ |
| `/datasets` | Datasets | Browse public datasets |

### Protected Routes (Require Authentication)
| Path | Component | Description |
|------|-----------|-------------|
| `/dashboard` | Dashboard | User statistics and overview |
| `/my-datasets` | MyDatasets | Manage user's uploaded datasets |
| `/datasets/upload` | UploadDataset | Upload new dataset (redirects to My Datasets) |
| `/augmentations` | Augmentations | List augmentation pipelines with feedback |
| `/augmentations/create` | CreateAugmentation | Create new augmentation |
| `/profile` | Profile | User profile management and password update |

### Route Protection
- **PrivateRoute**: Redirects to `/login` if not authenticated
- **PublicRoute**: Redirects to `/dashboard` if already authenticated

---

##  License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

##  Authors

- **[Muhammad Wasif Shakeel](https://github.com/mwasifshkeel)**
- **[Qasim Ahmed](https://github.com/qasimahmed06)**
- **[Hafiz Abdul Basit](https://github.com/230805Abdul)**

---

##  Acknowledgments

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [Axios](https://axios-http.com/)
- [Font Awesome](https://fontawesome.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

## Related Documentation

- [Backend Repository](https://github.com/mwasifshkeel/dataaughub-backend)
- [API Documentation](../dataaughub-backend/DOCUMENTATION.md)

---

