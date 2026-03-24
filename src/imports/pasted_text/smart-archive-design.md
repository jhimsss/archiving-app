Design a modern, professional, and responsive UI/UX for a system titled:

"Smart Archiving and Decision Support System for Accreditation Document Management"

This system will be built using:
- Ionic Framework v7 (mobile-first UI components)
- Vue 3 (Composition API)
- TypeScript
- Capacitor (for Android/iOS deployment)
- Pinia (state management)
- Vue Router (navigation)
- Chart.js (data visualization)

The design must be CLEAN, PROFESSIONAL, and SUITABLE FOR ACADEMIC INSTITUTIONS.
Use a neutral color palette (blue, white, gray), with clear hierarchy and accessibility.

-----------------------------------
CORE DESIGN REQUIREMENTS
-----------------------------------
1. Fully responsive (Desktop + Mobile + Tablet)
2. Mobile-first design (Ionic style UI)
3. Use cards, tabs, modals, and side menus
4. Include loading states, empty states, and error states
5. Clean dashboard with charts and summaries
6. Use real-world UX patterns (notifications, filters, search)

-----------------------------------
USER ROLES & DASHBOARDS
-----------------------------------

1. DEAN DASHBOARD
- Overview cards:
  • Total Programs
  • Total Areas
  • Compliance Score (Chart.js)
  • Pending Submissions
- Features:
  • Assign Areas to users
  • View all documents
  • Approve/reject submissions
  • Manage users
  • Configure deadlines
  • View audit logs
  • Export reports

2. PROGRAM CHAIR DASHBOARD
- Overview:
  • Program compliance progress
  • Area completion charts
- Features:
  • Monitor faculty submissions
  • View/download documents
  • Track curriculum & outcomes
  • Generate reports

3. FACULTY DASHBOARD
- Overview:
  • Assigned areas
  • Submission status
- Features:
  • Upload documents
  • Edit metadata
  • View version history
  • Respond to revisions

-----------------------------------
MAIN FEATURES UI SCREENS
-----------------------------------

AUTHENTICATION
- Login page (Email + Password)
- Forgot Password (OTP flow)
- Role-based redirection
- Session handling

DOCUMENT MANAGEMENT
- Upload screen (with drag & drop)
- Document list (table + card view)
- Filters:
  • Area
  • Program
  • Academic Year
- Search bar
- Document detail view
- Version history timeline

NOTIFICATIONS
- Notification bell with badge
- Notification list screen
- Settings (email + in-app preferences)

REPORTS & ANALYTICS
- Charts using Chart.js:
  • Compliance Score per Area
  • Submission Trends
- Export buttons (PDF/Excel UI)

PROFILE SETTINGS
- User info
- Change password
- Notification preferences

-----------------------------------
DATABASE AWARE DESIGN
-----------------------------------
Reflect these entities in UI:
- Users
- Programs
- Accreditation Areas
- Documents
- Document Versions
- Submission Schedules
- Compliance Scores
- Audit Logs

-----------------------------------
CODE GENERATION REQUIREMENTS
-----------------------------------
After designing, ALSO generate:
1. Ionic Vue 3 components using TypeScript
2. Use Composition API
3. Include:
   - Login Page
   - Dashboard Page
   - Document List Page
   - Upload Page
4. Use:
   - Vue Router for navigation
   - Pinia for state management
5. Include example Chart.js integration
6. Follow clean architecture and reusable components

-----------------------------------
STYLE GUIDE
-----------------------------------
- Font: modern sans-serif (Roboto / Inter)
- Rounded cards (12px+ radius)
- Soft shadows
- Clear spacing
- Icons (Ionicons)

-----------------------------------
OUTPUT FORMAT
-----------------------------------
1. High-fidelity UI design (Figma frames)
2. Component breakdown
3. Generated Ionic Vue code (TypeScript)