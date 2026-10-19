# TestArena QA - Automated & Manual Testing Practice Ground

A comprehensive, modern 7-page testing web application built specifically for QA Engineers, SDETs, and Automation Developers practicing with **Playwright**, **Cypress**, **Selenium**, and **Robot Framework**.

All interactive elements have unique, deterministic `id="..."` and `data-testid="..."` attributes for zero-locator-ambiguity test authoring.

---

## 🚀 Quick Start

Run the following commands in this directory:

```bash
# 1. Install dependencies (already pre-installed)
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📑 Included Testing Pages (7 Dedicated Lab Modules)

### 1. Hub Overview & Automated Test Runner (`/`)
- Suite metrics & locator inventory (60+ deterministic locators).
- Global Test Suite Health Runner: Simulates a full automated check of all 6 labs with pass/fail reports and celebratory confetti.
- Automation Code Cheat Sheet: Ready-to-copy code snippets for **Playwright**, **Cypress**, and **Selenium** (Python/Java).

### 2. Form Validations & Logic Sandbox (`/forms`)
- Real-time asynchronous username availability check (`#username-input`, `#username-status`).
- Dynamic conditional fields: Toggling **Business Account** reveals `#tax-id-input` and `#company-name-input`.
- Regex email validation and password strength criteria meter.
- Custom range slider (`#budget-range-input`), skill checkboxes, and simulated 1.4s network submission delay.
- Real-time live JSON DOM payload inspector.

### 3. Dynamic Data Grid & Pagination (`/tables`)
- 50+ mock user records with multi-column sorting (ID, Name, Role, Status).
- Instant multi-field text search & dropdown filters (Role, Status).
- Server-side simulated pagination (5, 10, 20 items per page with direct page jumps).
- Batch select ("Select All" checkbox) with bulk delete action toolbar.
- Inline row editing modal and deletion confirmation.
- "Simulate 2s Delay" button with loading skeleton (`#table-loading-skeleton`) to test async locators and explicit waits.

### 4. Modals, Alerts, Toasts & Delayed Popups (`/dialogs`)
- Browser-native dialog handlers: `window.alert()`, `window.confirm()`, and `window.prompt()`.
- Modern accessible modal dialog with focus trapping, `ESC` key handling, and backdrop dismissal.
- Nested modal stack (Level 1 opens Level 2).
- **3-Second Delayed Popup** (`#delayed-modal-content`): Critical for practicing `waitForSelector` and explicit timeout assertions.
- Toast Notification Generator (Success, Error, Warning, Info).

### 5. Drag & Drop, Sliders, Uploads & Canvas (`/interactions`)
- Interactive Kanban Board with HTML5 Drag-and-Drop between `#col-todo`, `#col-inprogress`, and `#col-done`.
- File upload dropzone (`#dropzone`, `#file-input`) with file metadata display and animated progress bar (`#upload-progress-bar`).
- Interactive 5-Star Rating component (`#star-1` to `#star-5`).
- HTML5 Canvas Signature Pad (`#signature-canvas`) with mouse drawing, clear, and capture preview.

### 6. Authentication, Lockouts & 2FA Flow (`/auth`)
- Preset autofill buttons: Admin, Standard User, and Locked Account.
- Security lockout mechanism: 3 consecutive failed attempts trigger a 30-second lockout countdown banner (`#lockout-banner`).
- Two-factor OTP verification screen with 6 auto-advancing single-character input boxes (`#otp-digit-0` to `#otp-digit-5`).
- Authenticated user profile with mock JWT session token viewer and logout button.

### 7. REST API Mock & Network Simulator (`/api-sandbox`)
- Interactive HTTP console supporting `GET`, `POST`, `PUT`, `DELETE`.
- Status code spoofer (200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error).
- Latency slider (0ms to 3000ms delay) to test client-side timeout thresholds.
- **Flaky Endpoint Simulator**: Fails with 500 on attempts 1 & 2, then succeeds on attempt 3 (ideal for testing retry logic).
- Pretty-printed JSON response viewer with one-click copy button.

---

## 🛠️ Tech Stack
- **Framework:** React 19 + Vite 8
- **Styling:** Modern Tailwind CSS + Custom CSS Glassmorphism
- **Icons:** Lucide React
- **Effects:** Canvas Confetti

Enjoy testing!
