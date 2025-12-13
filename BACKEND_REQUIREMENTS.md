# 🔌 BACKEND REQUIREMENTS - AUTO DZ

## 📋 Table of Contents

1. [Application Overview](#application-overview)
2. [Application Functionalities](#application-functionalities)
3. [Frontend File Structure](#frontend-file-structure)
4. [Backend API Requirements](#backend-api-requirements)
5. [Database Requirements](#database-requirements)
6. [Integration Guide](#integration-guide)
7. [Testing Guide](#testing-guide)

---

## 🎯 Application Overview

### What is AUTO DZ?

**AUTO DZ** is a vehicle history verification web application for Algeria. It allows users to:

- Search for vehicles by registration number (Algerian format: XXXXX-XXX-XX)
- View complete vehicle history reports (HTML format)
- Download reports as PDF files
- Access information about accidents, maintenance, ownership, and more

### Application Type

- **Frontend:** React 18 Single Page Application (SPA)
- **Backend:** REST API (you need to build this)
- **Architecture:** Client-Server separation

### Technology Stack

**Frontend:**
- React 18.2.0
- React Router DOM 6.26.0 (routing)
- Axios 1.7.0 (HTTP client)
- Tailwind CSS 3.4.0 (styling)
- Lucide React 0.344.0 (icons)
- Vite 7.2.7 (build tool)

**Backend (You Need to Build):**
- Any backend framework (Node.js, Python, Java, PHP, etc.)
- Database (PostgreSQL, MySQL, MongoDB, etc.)
- PDF generation library
- HTML report generation

---

## 🚀 Application Functionalities

### 1. Home Page (`/`)

**Purpose:** Landing page with marketing content and quick search

**Features:**
- Hero section with vehicle search form
- Features section (3 cards explaining benefits)
- Trust section (verification checklist)
- Pricing section (2 pricing plans)
- How it works section (4-step process)
- Testimonials section (3 client reviews)

**User Flow:**
1. User visits homepage
2. Can search vehicle directly from hero section
3. Can navigate to other pages via header

**Files Used:**
- `src/pages/HomePage.jsx` - Main page component
- `src/components/home/HeroSection.jsx` - Search form
- `src/components/home/FeaturesSection.jsx` - Feature cards
- `src/components/home/TrustSection.jsx` - Verification list
- `src/components/home/PricingSection.jsx` - Pricing plans
- `src/components/home/HowItWorks.jsx` - Process steps
- `src/components/home/Testimonials.jsx` - Client reviews

---

### 2. Vehicle Lookup Page (`/lookup`)

**Purpose:** Search for vehicle by registration number

**Features:**
- Registration number input field
- Auto-formatting (formats as user types: XXXXX-XXX-XX)
- Format validation
- Loading states
- Error handling

**User Flow:**
1. User enters registration number (e.g., "12345-678-16")
2. Frontend validates format
3. Sends POST request to backend: `/api/vehicle/lookup`
4. Backend searches vehicle and generates report
5. Backend returns `reportId`
6. Frontend redirects to `/report/{reportId}`

**API Call:**
```javascript
POST /api/vehicle/lookup
Body: { "registrationNumber": "12345-678-16" }
Response: { "success": true, "reportId": "uuid" }
```

**Files Used:**
- `src/pages/LookupPage.jsx` - Lookup page component
- `src/services/api.js` - API service (vehicleAPI.lookup)
- `src/utils/validation.js` - Format validation functions

**Validation:**
- Format: `XXXXX-XXX-XX` (5 digits, dash, 3 digits, dash, 2 digits)
- Frontend validates before sending to backend
- Backend should also validate for security

---

### 3. Report Display Page (`/report/:reportId`)

**Purpose:** Display vehicle history report

**Features:**
- Display HTML report content
- Show vehicle basic info (make, model, year)
- Download PDF button
- Loading states
- Error handling

**User Flow:**
1. User arrives at `/report/{reportId}`
2. Frontend fetches report: `GET /api/vehicle/report/{reportId}`
3. Backend returns HTML report and vehicle info
4. Frontend displays HTML using `dangerouslySetInnerHTML`
5. User can download PDF by clicking button
6. Frontend fetches PDF: `GET /api/vehicle/report/{reportId}/pdf`
7. Browser downloads PDF file

**API Calls:**
```javascript
// Get report
GET /api/vehicle/report/{reportId}
Response: {
  "success": true,
  "reportHtml": "<html>...</html>",
  "vehicleInfo": {
    "registrationNumber": "12345-678-16",
    "make": "Toyota",
    "model": "Corolla",
    "year": 2020
  }
}

// Download PDF
GET /api/vehicle/report/{reportId}/pdf
Response: PDF file (binary/blob)
```

**Files Used:**
- `src/pages/ReportPage.jsx` - Report display component
- `src/services/api.js` - API service (vehicleAPI.getReport, vehicleAPI.downloadPDF)

**Important:**
- `reportHtml` must be complete, valid HTML
- Can include inline CSS for styling
- Will be rendered directly in React component
- PDF should match HTML content

---

### 4. Login Page (`/login`)

**Purpose:** User authentication (UI only - backend integration optional)

**Features:**
- Email/username input
- Password input with show/hide toggle
- Forgot password link
- Social login buttons (UI only)
- Form validation

**Current Status:**
- Frontend UI is complete
- Backend integration is **optional** (not required for core functionality)
- If you want authentication, you'll need to implement login API

**Files Used:**
- `src/pages/LoginPage.jsx` - Login page component

**Note:** Login functionality is not required for the core vehicle lookup feature. You can implement it later if needed.

---

### 5. Register Page (`/register`)

**Purpose:** User registration (UI only - backend integration optional)

**Features:**
- Username input
- Contact number input
- Password input with show/hide toggle
- Confirm password input
- Password strength validation
- Social login buttons (UI only)

**Current Status:**
- Frontend UI is complete
- Backend integration is **optional**
- Password validation is implemented on frontend

**Files Used:**
- `src/pages/RegisterPage.jsx` - Register page component
- `src/utils/validation.js` - Password validation function

**Note:** Registration functionality is not required for the core vehicle lookup feature.

---

### 6. Contact Page (`/contact`)

**Purpose:** Display contact information and team members

**Features:**
- Contact information (address, phone, email)
- GPS location with Google Maps embed
- Team members list (6 members)

**Team Members:**
1. Bousahla Ahmed Abdelghani
2. Mehdid Aymen
3. Djair mouad
4. Kadiri Mounir
5. Blaha Mohamed yacine
6. Bouzien Moustafa Habib

**Files Used:**
- `src/pages/ContactPage.jsx` - Contact page component

**Note:** This page is static - no backend required.

---

### 7. Header Component (All Pages)

**Purpose:** Navigation bar on all pages

**Features:**
- Logo and brand name
- Navigation links (Home, Pricing, Contact)
- Login button
- Dark/Light mode toggle
- Mobile responsive menu

**Files Used:**
- `src/components/layout/Header.jsx` - Header component
- `src/context/ThemeContext.jsx` - Theme management

**Theme System:**
- Dark mode / Light mode toggle
- Theme preference saved in localStorage
- Applied to entire app

---

### 8. Footer Component (All Pages)

**Purpose:** Footer on all pages

**Features:**
- Company information
- Contact details
- Navigation links
- Social media links
- Legal links
- Login/Register buttons

**Files Used:**
- `src/components/layout/Footer.jsx` - Footer component

---

## 📁 Frontend File Structure (Detailed)

### Root Directory

```
autodz/
├── FRONTEND.md                    # This is the frontend (read this first)
├── BACKEND_REQUIREMENTS.md        # Complete backend guide (this file)
├── package.json                   # Dependencies and scripts
├── vite.config.js                 # Vite build configuration
├── tailwind.config.js             # Tailwind CSS configuration
├── postcss.config.js              # PostCSS configuration
├── index.html                     # HTML entry point
├── .env                           # Environment variables (API URL)
├── .gitignore                     # Git ignore rules
├── node_modules/                  # Dependencies (auto-generated)
├── public/
│   └── images/                    # Static images
└── src/                           # Source code
```

### Source Code Structure (`src/`)

```
src/
├── main.jsx                       # Application entry point
├── App.jsx                        # Main app component (routing)
├── index.css                      # Global styles (Tailwind)
│
├── context/
│   └── ThemeContext.jsx          # Dark/Light mode context
│
├── services/
│   └── api.js                    # API service (HTTP requests)
│
├── utils/
│   └── validation.js             # Validation functions
│
├── components/
│   ├── layout/
│   │   ├── Header.jsx            # Navigation header
│   │   └── Footer.jsx            # Footer
│   └── home/
│       ├── HeroSection.jsx       # Hero with search
│       ├── FeaturesSection.jsx   # Feature cards
│       ├── TrustSection.jsx      # Verification checklist
│       ├── PricingSection.jsx    # Pricing plans
│       ├── HowItWorks.jsx        # Process steps
│       └── Testimonials.jsx      # Client reviews
│
└── pages/
    ├── HomePage.jsx              # Home page
    ├── LookupPage.jsx            # Vehicle search
    ├── ReportPage.jsx            # Report display
    ├── LoginPage.jsx             # Login form
    ├── RegisterPage.jsx          # Registration form
    └── ContactPage.jsx           # Contact & team
```

---

## 📄 File Descriptions (What Each File Does)

### Configuration Files

#### `package.json`
**Purpose:** Project dependencies and scripts
**Contains:**
- Dependencies: react, react-dom, react-router-dom, axios, lucide-react
- Dev dependencies: vite, tailwindcss, eslint, etc.
- Scripts: `npm run dev`, `npm run build`

#### `vite.config.js`
**Purpose:** Vite build tool configuration
**What it does:**
- Configures React plugin
- Sets development server port (5173)
- Configures build settings

#### `tailwind.config.js`
**Purpose:** Tailwind CSS configuration
**What it does:**
- Defines custom colors (primary: #6366F1, secondary: #60A5FA)
- Configures dark mode
- Sets up custom theme

#### `postcss.config.js`
**Purpose:** PostCSS configuration
**What it does:**
- Processes CSS with Tailwind
- Adds autoprefixer for browser compatibility

#### `.env`
**Purpose:** Environment variables
**Contains:**
- `VITE_API_URL=http://localhost:5000/api` - Backend API URL
**Important:** Update this with your backend URL!

#### `index.html`
**Purpose:** HTML entry point
**What it does:**
- Root `<div id="root">` where React app mounts
- Links to main.jsx
- Sets page title and meta tags

---

### Core Application Files

#### `src/main.jsx`
**Purpose:** Application entry point
**What it does:**
- Renders React app to DOM
- Wraps app with BrowserRouter (routing)
- Wraps app with ThemeProvider (dark mode)
- Imports global CSS

**Code Structure:**
```javascript
ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </BrowserRouter>
)
```

#### `src/App.jsx`
**Purpose:** Main app component with routing
**What it does:**
- Defines all routes (/, /lookup, /report/:id, /login, /register, /contact)
- Renders Header and Footer on all pages
- Handles page navigation

**Routes:**
- `/` → HomePage
- `/lookup` → LookupPage
- `/report/:reportId` → ReportPage
- `/login` → LoginPage
- `/register` → RegisterPage
- `/contact` → ContactPage

#### `src/index.css`
**Purpose:** Global styles
**What it does:**
- Imports Tailwind CSS
- Imports Google Fonts (Inter)
- Defines custom CSS classes
- Sets up dark mode styles

---

### Context (State Management)

#### `src/context/ThemeContext.jsx`
**Purpose:** Dark/Light mode theme management
**What it does:**
- Provides theme state (light/dark)
- Saves theme preference to localStorage
- Applies dark class to HTML element
- Exports `useTheme()` hook for components

**Usage:**
- Components use `const { theme, toggleTheme } = useTheme()`
- Theme persists across page reloads

---

### Services (API Integration)

#### `src/services/api.js`
**Purpose:** HTTP client and API service
**What it does:**
- Creates Axios instance with base URL
- Defines 3 API functions:
  1. `vehicleAPI.lookup(registrationNumber)` - Search vehicle
  2. `vehicleAPI.getReport(reportId)` - Get HTML report
  3. `vehicleAPI.downloadPDF(reportId)` - Download PDF

**API Base URL:**
- Reads from `.env` file: `VITE_API_URL`
- Default: `http://localhost:5000/api`

**Functions:**
```javascript
// 1. Lookup vehicle
vehicleAPI.lookup("12345-678-16")
// Returns: { success: true, reportId: "uuid" }

// 2. Get report
vehicleAPI.getReport("uuid")
// Returns: { success: true, reportHtml: "...", vehicleInfo: {...} }

// 3. Download PDF
vehicleAPI.downloadPDF("uuid")
// Returns: Blob (PDF file)
```

---

### Utils (Helper Functions)

#### `src/utils/validation.js`
**Purpose:** Input validation functions
**What it does:**
- `validateRegistrationNumber(regNumber)` - Validates format XXXXX-XXX-XX
- `formatRegistrationNumber(value)` - Auto-formats input as user types
- `validatePassword(password)` - Validates password strength

**Registration Number Format:**
- Pattern: `/^\d{5}-\d{3}-\d{2}$/`
- Example: "12345-678-16"
- Frontend validates before sending to backend

---

### Layout Components

#### `src/components/layout/Header.jsx`
**Purpose:** Navigation header (appears on all pages)
**What it does:**
- Displays logo and brand name
- Shows navigation links (Home, Pricing, Contact)
- Login button
- Dark/Light mode toggle button
- Mobile responsive menu

**Features:**
- Sticky header (stays at top when scrolling)
- Active route highlighting
- Mobile hamburger menu

#### `src/components/layout/Footer.jsx`
**Purpose:** Footer (appears on all pages)
**What it does:**
- Displays company info (AutoVerif)
- Shows contact information
- Navigation links
- Social media links
- Legal links
- Login/Register buttons

---

### Home Page Components

#### `src/components/home/HeroSection.jsx`
**Purpose:** Hero section with search form
**What it does:**
- Displays main headline
- Shows search input field
- Formats registration number as user types
- Submits search and navigates to lookup page

**User Interaction:**
- User types registration number
- Auto-formats to XXXXX-XXX-XX
- On submit, navigates to `/lookup?reg=12345-678-16`

#### `src/components/home/FeaturesSection.jsx`
**Purpose:** Features section (3 cards)
**What it does:**
- Displays 3 feature cards with icons
- Shows benefits of using the service
- Static content (no backend needed)

#### `src/components/home/TrustSection.jsx`
**Purpose:** Trust section with verification checklist
**What it does:**
- Lists what the service verifies
- Shows 8 verification points in 2 columns
- Static content (no backend needed)

#### `src/components/home/PricingSection.jsx`
**Purpose:** Pricing plans section
**What it does:**
- Displays 2 pricing plans
- Shows prices, discounts, savings
- "Acheter" (Buy) buttons navigate to lookup page

#### `src/components/home/HowItWorks.jsx`
**Purpose:** How it works section
**What it does:**
- Displays 4-step process
- Shows numbered steps with descriptions
- Static content (no backend needed)

#### `src/components/home/Testimonials.jsx`
**Purpose:** Client testimonials section
**What it does:**
- Displays 3 testimonial cards
- Shows 5-star ratings
- Client names and locations
- Static content (no backend needed)

---

### Page Components

#### `src/pages/HomePage.jsx`
**Purpose:** Home page
**What it does:**
- Combines all home sections
- Renders: Hero, Features, Trust, Pricing, HowItWorks, Testimonials

#### `src/pages/LookupPage.jsx`
**Purpose:** Vehicle search page
**What it does:**
- Displays search form
- Validates registration number format
- Calls `vehicleAPI.lookup()`
- Shows loading state
- Handles errors
- Redirects to report page on success

**Key Features:**
- Pre-fills from URL parameter (`?reg=12345-678-16`)
- Real-time format validation
- Error messages
- Loading spinner

#### `src/pages/ReportPage.jsx`
**Purpose:** Report display page
**What it does:**
- Fetches report using `vehicleAPI.getReport(reportId)`
- Displays vehicle basic info (make, model, year)
- Renders HTML report using `dangerouslySetInnerHTML`
- Provides PDF download button
- Calls `vehicleAPI.downloadPDF(reportId)` on click
- Shows loading and error states

**Key Features:**
- Displays HTML report content
- Vehicle info cards
- PDF download functionality
- Back button to return to search

#### `src/pages/LoginPage.jsx`
**Purpose:** Login page
**What it does:**
- Displays login form
- Email/username input
- Password input with show/hide toggle
- Form validation
- Social login buttons (UI only)

**Note:** Backend integration optional - not required for core functionality

#### `src/pages/RegisterPage.jsx`
**Purpose:** Registration page
**What it does:**
- Displays registration form
- Username, contact, password inputs
- Password confirmation
- Password strength validation
- Social login buttons (UI only)

**Note:** Backend integration optional - not required for core functionality

#### `src/pages/ContactPage.jsx`
**Purpose:** Contact page
**What it does:**
- Displays contact information
- Shows GPS coordinates
- Embeds Google Maps
- Lists all 6 team members

**Note:** Static page - no backend required

---

## 🔌 Backend API Requirements

### Overview

Your backend must implement **exactly 3 endpoints** to make this frontend work:

1. **POST `/api/vehicle/lookup`** - Search vehicle and generate report
2. **GET `/api/vehicle/report/:reportId`** - Get HTML report
3. **GET `/api/vehicle/report/:reportId/pdf`** - Download PDF

---

### Endpoint 1: Vehicle Lookup

**Endpoint:** `POST /api/vehicle/lookup`

**Purpose:** Search for vehicle by registration number and generate report

#### Request

**URL:** `POST http://your-backend-url/api/vehicle/lookup`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "registrationNumber": "12345-678-16"
}
```

**Registration Number Format:**
- Pattern: `XXXXX-XXX-XX` (5 digits, dash, 3 digits, dash, 2 digits)
- Example: `12345-678-16`
- Frontend validates format before sending
- Backend should also validate for security

#### Response (Success)

**Status Code:** `200 OK`

**Body:**
```json
{
  "success": true,
  "reportId": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Fields:**
- `success` (boolean, required): Must be `true`
- `reportId` (string, required): Unique identifier for the report
  - Can be UUID, database ID, or any unique string
  - Must be persistent (can be retrieved later)
  - Used to fetch the report

#### Response (Error)

**Status Code:** `400 Bad Request` or `404 Not Found`

**Body:**
```json
{
  "success": false,
  "message": "Vehicle not found with registration number: 12345-678-16"
}
```

**Error Scenarios:**
- Invalid registration number format
- Vehicle not found in database
- Database connection error
- Report generation failed

#### Implementation Notes

1. **Registration Number:**
   - Always comes in format `XXXXX-XXX-XX`
   - Trim whitespace before processing
   - Validate format on backend

2. **Report Generation:**
   - Generate report immediately or queue it
   - Store report with unique `reportId`
   - `reportId` must be persistent

3. **Response Time:**
   - Should respond within 30 seconds
   - If report generation takes longer, consider async processing

---

### Endpoint 2: Get Report

**Endpoint:** `GET /api/vehicle/report/:reportId`

**Purpose:** Retrieve the HTML report and vehicle information

#### Request

**URL:** `GET http://your-backend-url/api/vehicle/report/{reportId}`

**Example:**
```
GET /api/vehicle/report/550e8400-e29b-41d4-a716-446655440000
```

**Headers:**
```
Accept: application/json
```

**URL Parameters:**
- `reportId` (string, required): The report ID from lookup endpoint

#### Response (Success)

**Status Code:** `200 OK`

**Body:**
```json
{
  "success": true,
  "reportId": "550e8400-e29b-41d4-a716-446655440000",
  "reportHtml": "<html><head><title>Rapport Véhicule</title><style>...</style></head><body><h1>Rapport Complet</h1><p>Informations du véhicule...</p></body></html>",
  "vehicleInfo": {
    "registrationNumber": "12345-678-16",
    "make": "Toyota",
    "model": "Corolla",
    "year": 2020
  }
}
```

**Fields:**
- `success` (boolean, required): Must be `true`
- `reportId` (string, required): The report ID
- `reportHtml` (string, required): Complete HTML content
  - Must be valid, self-contained HTML
  - Can include inline CSS in `<style>` tags
  - Will be rendered using `dangerouslySetInnerHTML` in React
  - Should be styled and formatted
- `vehicleInfo` (object, required): Basic vehicle information
  - `registrationNumber` (string, required)
  - `make` (string, optional): Vehicle brand/manufacturer
  - `model` (string, optional): Vehicle model
  - `year` (number, optional): Year of manufacture

**HTML Report Requirements:**
- Must be complete HTML document or HTML fragment
- Can include CSS (inline or in `<style>` tags)
- Should be readable and well-formatted
- Example structure:
```html
<div>
  <h2>Informations du Véhicule</h2>
  <p>Numéro d'immatriculation: 12345-678-16</p>
  <h3>Historique</h3>
  <ul>
    <li>Accident en 2021</li>
    <li>Contrôle technique: 2023</li>
  </ul>
</div>
```

#### Response (Error)

**Status Code:** `404 Not Found` or `500 Internal Server Error`

**Body:**
```json
{
  "success": false,
  "message": "Report not found"
}
```

**Error Scenarios:**
- Invalid or non-existent `reportId`
- Report expired or deleted
- Database error

---

### Endpoint 3: Download PDF

**Endpoint:** `GET /api/vehicle/report/:reportId/pdf`

**Purpose:** Download the report as a PDF file

#### Request

**URL:** `GET http://your-backend-url/api/vehicle/report/{reportId}/pdf`

**Example:**
```
GET /api/vehicle/report/550e8400-e29b-41d4-a716-446655440000/pdf
```

**Headers:**
```
Accept: application/pdf
```

**URL Parameters:**
- `reportId` (string, required): The report ID

#### Response (Success)

**Status Code:** `200 OK`

**Headers:**
```
Content-Type: application/pdf
Content-Disposition: attachment; filename="rapport-12345-678-16.pdf"
```

**Body:**
- PDF file (binary data)
- Should match the HTML report content
- Properly formatted PDF document

#### Response (Error)

**Status Code:** `404 Not Found` or `500 Internal Server Error`

**Body (JSON):**
```json
{
  "success": false,
  "message": "PDF not available for this report"
}
```

**Note:** If PDF generation fails, return JSON error. Frontend will show error message.

---

## 🗄️ Database Requirements

### Suggested Database Schema

Your backend will need to store vehicle data and reports. Here's a suggested schema:

#### Vehicles Table
```sql
CREATE TABLE vehicles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  registration_number VARCHAR(20) UNIQUE NOT NULL,
  make VARCHAR(100),
  model VARCHAR(100),
  year INT,
  color VARCHAR(50),
  fuel_type VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### Reports Table
```sql
CREATE TABLE reports (
  id VARCHAR(255) PRIMARY KEY,
  vehicle_id INT,
  registration_number VARCHAR(20) NOT NULL,
  report_html TEXT NOT NULL,
  vehicle_make VARCHAR(100),
  vehicle_model VARCHAR(100),
  vehicle_year INT,
  pdf_path VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);
```

#### Vehicle History Table (Optional)
```sql
CREATE TABLE vehicle_history (
  id INT PRIMARY KEY AUTO_INCREMENT,
  vehicle_id INT,
  event_type VARCHAR(50), -- 'accident', 'maintenance', 'ownership_change'
  event_date DATE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);
```

### Data Flow

1. **Lookup Request:**
   - Search `vehicles` table by `registration_number`
   - If found, generate report from `vehicle_history`
   - If not found, return error

2. **Report Generation:**
   - Collect all vehicle history data
   - Generate HTML report
   - Generate PDF report
   - Store both in `reports` table
   - Return `reportId`

3. **Report Retrieval:**
   - Query `reports` table by `reportId`
   - Return HTML and vehicle info

4. **PDF Download:**
   - Query `reports` table by `reportId`
   - Read PDF file from storage
   - Return PDF binary data

---

## 🔧 Backend Implementation Guide

### Step 1: Choose Your Technology

**Recommended Options:**
- **Node.js + Express** - Fast, JavaScript ecosystem
- **Python + Flask/FastAPI** - Easy, good for data processing
- **Java + Spring Boot** - Enterprise-grade
- **PHP + Laravel** - Web-focused

### Step 2: Set Up Project Structure

```
backend/
├── src/
│   ├── routes/
│   │   └── vehicle.js          # Vehicle routes
│   ├── controllers/
│   │   └── vehicleController.js # Business logic
│   ├── services/
│   │   ├── reportService.js    # Report generation
│   │   └── pdfService.js        # PDF generation
│   ├── models/
│   │   └── Vehicle.js           # Database models
│   └── utils/
│       └── validation.js        # Validation functions
├── config/
│   └── database.js              # Database connection
└── package.json
```

### Step 3: Implement Endpoints

#### Endpoint 1: POST /api/vehicle/lookup

**Pseudocode:**
```
1. Receive registrationNumber from request body
2. Validate format (XXXXX-XXX-XX)
3. Search database for vehicle
4. If not found, return error
5. Generate report (HTML + PDF)
6. Store report in database
7. Generate unique reportId
8. Return { success: true, reportId: "..." }
```

#### Endpoint 2: GET /api/vehicle/report/:reportId

**Pseudocode:**
```
1. Extract reportId from URL
2. Query database for report
3. If not found, return 404
4. Return { success: true, reportHtml: "...", vehicleInfo: {...} }
```

#### Endpoint 3: GET /api/vehicle/report/:reportId/pdf

**Pseudocode:**
```
1. Extract reportId from URL
2. Query database for report
3. If not found, return 404
4. Read PDF file from storage
5. Set Content-Type: application/pdf header
6. Return PDF binary data
```

### Step 4: Report Generation

#### HTML Report Generation

**Options:**
1. **Template Engine** (Recommended)
   - Use Handlebars, EJS, or similar
   - Create HTML template
   - Fill with vehicle data

2. **String Concatenation**
   - Build HTML string manually
   - Include CSS inline

**Example Template:**
```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial; }
    h1 { color: #6366F1; }
  </style>
</head>
<body>
  <h1>Rapport Véhicule</h1>
  <p>Numéro: {{registrationNumber}}</p>
  <h2>Historique</h2>
  {{#each history}}
    <p>{{date}}: {{description}}</p>
  {{/each}}
</body>
</html>
```

#### PDF Generation

**Libraries:**
- **Node.js:** Puppeteer, PDFKit, jsPDF
- **Python:** ReportLab, WeasyPrint
- **Java:** iText, Apache PDFBox
- **PHP:** TCPDF, FPDF

**Recommended Approach:**
1. Generate HTML report first
2. Convert HTML to PDF using library
3. Store PDF file
4. Return PDF when requested

**Example (Node.js + Puppeteer):**
```javascript
const puppeteer = require('puppeteer');

async function generatePDF(html) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(html);
  const pdf = await page.pdf({ format: 'A4' });
  await browser.close();
  return pdf;
}
```

### Step 5: CORS Configuration

**Critical:** Your backend MUST allow requests from frontend origin.

**Example (Node.js/Express):**
```javascript
const cors = require('cors');

app.use(cors({
  origin: 'http://localhost:5173', // Frontend URL
  credentials: true
}));
```

**For Production:**
```javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}));
```

---

## 🧪 Testing Guide

### Test Endpoint 1: Vehicle Lookup

```bash
curl -X POST http://localhost:5000/api/vehicle/lookup \
  -H "Content-Type: application/json" \
  -d '{"registrationNumber": "12345-678-16"}'
```

**Expected Response:**
```json
{
  "success": true,
  "reportId": "abc123"
}
```

### Test Endpoint 2: Get Report

```bash
curl http://localhost:5000/api/vehicle/report/abc123
```

**Expected Response:**
```json
{
  "success": true,
  "reportId": "abc123",
  "reportHtml": "<html>...</html>",
  "vehicleInfo": {
    "registrationNumber": "12345-678-16",
    "make": "Toyota",
    "model": "Corolla",
    "year": 2020
  }
}
```

### Test Endpoint 3: Download PDF

```bash
curl http://localhost:5000/api/vehicle/report/abc123/pdf \
  --output report.pdf
```

**Expected Response:**
- PDF file downloaded to `report.pdf`

---

## ✅ Implementation Checklist

### Backend Setup
- [ ] Choose backend framework
- [ ] Set up project structure
- [ ] Configure database connection
- [ ] Set up CORS

### Database
- [ ] Create database
- [ ] Create vehicles table
- [ ] Create reports table
- [ ] Create vehicle_history table (optional)
- [ ] Insert sample data for testing

### Endpoint 1: Vehicle Lookup
- [ ] Create POST /api/vehicle/lookup route
- [ ] Validate registration number format
- [ ] Search vehicle in database
- [ ] Generate HTML report
- [ ] Generate PDF report
- [ ] Store report in database
- [ ] Generate unique reportId
- [ ] Return success response
- [ ] Handle errors

### Endpoint 2: Get Report
- [ ] Create GET /api/vehicle/report/:reportId route
- [ ] Extract reportId from URL
- [ ] Query report from database
- [ ] Return HTML and vehicle info
- [ ] Handle missing reports (404)
- [ ] Handle server errors (500)

### Endpoint 3: Download PDF
- [ ] Create GET /api/vehicle/report/:reportId/pdf route
- [ ] Extract reportId from URL
- [ ] Query report from database
- [ ] Read PDF file from storage
- [ ] Set proper headers
- [ ] Return PDF binary data
- [ ] Handle errors

### Testing
- [ ] Test all 3 endpoints with curl
- [ ] Test with frontend application
- [ ] Test error scenarios
- [ ] Test with invalid data

### Production
- [ ] Update CORS for production domain
- [ ] Set up environment variables
- [ ] Configure error logging
- [ ] Set up monitoring

---

## 🚀 Integration Steps

### Step 1: Start Backend Server

```bash
# In your backend project
npm start
# or
python app.py
# or
php -S localhost:5000
```

Backend should run on `http://localhost:5000`

### Step 2: Update Frontend Configuration

Edit `autodz/.env`:
```
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start Frontend

```bash
# In autodz folder
npm run dev
```

Frontend runs on `http://localhost:5173`

### Step 4: Test Integration

1. Open `http://localhost:5173` in browser
2. Enter registration number: `12345-678-16`
3. Click "Obtenir le rapport"
4. Should redirect to report page
5. Report should display
6. PDF download should work

---

## 📊 Complete Application Flow

### User Journey

1. **User visits homepage** (`/`)
   - Sees hero section with search form
   - Can search directly or navigate

2. **User searches vehicle** (`/lookup`)
   - Enters registration number
   - Frontend validates format
   - Sends POST to `/api/vehicle/lookup`
   - Backend generates report
   - Backend returns `reportId`
   - Frontend redirects to `/report/{reportId}`

3. **User views report** (`/report/{reportId}`)
   - Frontend fetches GET `/api/vehicle/report/{reportId}`
   - Backend returns HTML report
   - Frontend displays report
   - User can download PDF

4. **User downloads PDF**
   - Clicks download button
   - Frontend fetches GET `/api/vehicle/report/{reportId}/pdf`
   - Backend returns PDF file
   - Browser downloads PDF

### Data Flow

```
Frontend                    Backend                    Database
   |                           |                           |
   |-- POST /lookup ---------->|                           |
   |   {regNumber}             |-- Search vehicle -------->|
   |                           |                           |
   |                           |<-- Vehicle data ----------|
   |                           |                           |
   |                           |-- Generate report         |
   |                           |-- Store report ---------->|
   |                           |                           |
   |<-- {reportId} ------------|                           |
   |                           |                           |
   |-- GET /report/{id} ------->|                           |
   |                           |-- Get report ------------>|
   |                           |                           |
   |                           |<-- Report data -----------|
   |<-- {html, vehicleInfo} ---|                           |
   |                           |                           |
   |-- GET /report/{id}/pdf -->|                           |
   |                           |-- Get PDF --------------->|
   |                           |                           |
   |                           |<-- PDF file --------------|
   |<-- PDF blob --------------|                           |
```

---

## 🎯 Summary

### What the Frontend Provides

✅ Complete user interface
✅ All pages and components
✅ API integration code
✅ Form validation
✅ Error handling
✅ Loading states
✅ Responsive design
✅ Dark/Light mode

### What the Backend Must Provide

✅ 3 API endpoints
✅ Database for vehicles and reports
✅ Report generation (HTML + PDF)
✅ Vehicle data lookup
✅ Error handling
✅ CORS configuration

### What You Need to Build

1. **Backend Server** - Any framework you prefer
2. **Database** - Store vehicles and reports
3. **Report Generator** - Generate HTML reports
4. **PDF Generator** - Convert HTML to PDF
5. **3 API Endpoints** - As specified above

---

## 📞 Support

If you have questions:
1. Check this document first
2. Review frontend code in `src/services/api.js`
3. Test endpoints with curl commands
4. Check browser console for errors

---

**Your backend is complete when all 3 endpoints work with the frontend!** 🎉

Good luck! 🚀

