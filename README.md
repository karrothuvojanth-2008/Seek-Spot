# FindIt – Smart Campus Lost and Found Management System
### Complete Frontend Architecture (HTML5, CSS3, Vanilla JavaScript)
**College Project · Ready for Python Flask Backend & MySQL (`findit_final`)**

FindIt is an intelligent, verified web application engineered for college campuses to eliminate lost property clutter. It bridges students, faculty, and campus administrators through automated 100-point attribute matching, secure ownership verification, and centralized physical collection desks.

---

## 🎨 Design System & Theme
- **Theme Palette**:
  - **Primary Navy Blue** (`#0B172A`, `#112240`, `#070E1B`): Academic authority, trust, institutional elegance.
  - **Secondary Royal Blue** (`#1D4ED8`, `#2563EB`, `#3B82F6`): Interactive focus, smart matching badges, buttons.
  - **Crisp White & Soft Slate** (`#FFFFFF`, `#F8FAFC`, `#F1F5F9`): Uncluttered reading experience, cards with subtle layered shadows.
  - **Functional Accents**:
    - Lost Property: `#DC2626`
    - Found Property: `#059669`
    - Pending Decision: `#D97706`
    - Under Review: `#7C3AED`
- **Typography**: Clean, geometric modern sans-serif (`Plus Jakarta Sans`) with monospace accents (`JetBrains Mono`).
- **Icons**: Scalable, zero-dependency inline SVG vector icons.
- **Responsiveness**: Fully adaptive for Desktop (>1200px), Laptop (1024px – 1200px), Tablet (768px – 1024px), and Mobile (<768px).

---

## 📁 Project Directory Structure

```
Findit/
│
├── index.html                 # [Page 1] Homepage & Public Landing Portal
├── register.html              # [Page 2] Student Registration Form
├── login.html                 # [Page 3] Student Login Interface
├── student-dashboard.html     # [Page 4] Student Dashboard
├── report-lost.html           # [Page 5] Report Lost Item Form (with image preview)
├── report-found.html          # [Page 6] Report Found Item Form (with image preview)
├── browse-items.html          # [Page 7] Campus Directory Browsing & Filtering
├── item-details.html          # [Page 8] Detailed Item Information & Claim Action
├── matches.html               # [Page 9] Smart Matching Results & 100-pt Breakdown
├── submit-claim.html          # [Page 10] Ownership Claim Submission Form
├── my-reports.html            # [Page 11] Student Report Management Directory
├── my-claims.html             # [Page 12] Student Claim Tracking & Admin Remarks
├── profile.html               # [Page 13] Student Profile & Privacy Management
│
├── admin-login.html           # [Page 14] Staff & Administrator Login Interface
├── admin-dashboard.html       # [Page 15] Administrator Dashboard
├── manage-students.html       # [Page 16] Admin Student Management Directory
├── manage-items.html          # [Page 17] Admin Item Inventory Management
├── verify-claims.html         # [Page 18] Admin Claim Verification Panel
├── returns.html               # [Page 19] Admin Item Return & Handover Management
├── admin-reports.html         # [Page 20] Administrative Reports & Data Exports
│
├── css/
│   ├── style.css              # Master tokens, shared buttons, badges, forms & landing
│   ├── dashboard.css          # Student & Admin dashboard layouts, sidebars, tables, modals
│   └── responsive.css         # Media queries for tablet, desktop, and mobile drawer
│
├── js/
│   ├── main.js                # Application bootstrap & toast notification manager
│   ├── navigation.js          # Mobile drawer toggle, sidebar collapse & active links
│   ├── validation.js          # Form validation, password visibility & image previews
│   ├── student.js             # Student portal form handlers & interactive filters
│   ├── admin.js               # Admin verification modals, approve/reject & returns
│   └── api.js                 # Centralized Python Flask REST API client contract
│
└── README.md                  # Project documentation & backend integration roadmap
```

---

## 📄 Complete Page Overview (All 20 Pages)

### Public & Student Pages
1. **`index.html` (Homepage)**:
   - Modern navbar with Home, Browse Items, How It Works, Features, Campus Collection, Report Lost, Report Found, Login, Register.
   - Hero section with exact copy, dual report buttons, and demonstration match card.
   - Three-step workflow (Report &rarr; Match &rarr; Verify &amp; Recover).
   - Six system feature cards and designated campus collection points overview.
2. **`register.html` (Student Registration)**:
   - Full Name, Student ID, College Email, Department, Year of Study, Phone Number, Password, Confirm Password.
   - Client-side validation, password visibility toggles, and privacy protection note.
3. **`login.html` (Student Login)**:
   - College Email / Student ID and Password with show/hide toggle.
   - Remember Me checkbox, Forgot Password interface, and link to Admin Login.
4. **`student-dashboard.html` (Student Dashboard)**:
   - Collapsible sidebar navigation.
   - Welcome banner with quick actions (Report Lost, Report Found, Browse).
   - Neutral summary cards (*My Lost Reports*, *My Found Reports*, *Possible Matches*, *My Active Claims*).
   - Empty state placeholders ready for Flask API synchronization.
5. **`report-lost.html` (Report Lost Item)**:
   - Item Name, Category (6 campus categories), Brand, Colour, Date Lost, Campus Location, Description.
   - Optional reference image upload with live client-side preview and remove button.
6. **`report-found.html` (Report Found Item)**:
   - Found item fields, category dropdown, date, campus location, and description.
   - Prominent custody disclaimer stating that reporting does not establish legal ownership.
7. **`browse-items.html` (Browse Items)**:
   - Live search input, category dropdown, Lost/Found toggle, and campus location filter.
   - Item card grid layout and clean empty state for database listings.
8. **`item-details.html` (Item Details)**:
   - Image display placeholder, item specifications, and description.
   - "Submit Ownership Claim" CTA button and student privacy protection guard.
9. **`matches.html` (Smart Matching Results)**:
   - Full implementation of the **Finalized 100-Point Matching Algorithm**:
     - Item Name Similarity (30 pts)
     - Category Matching (30 pts)
     - Location Similarity (15 pts)
     - Date Similarity (15 pts)
     - Description Similarity (10 pts)
   - Match Classification: Strong Match (80–100), Possible Match (60–79), Weak Match (0–59, not suggested).
   - Visual factor progress meters and policy disclaimer stating matching indicates possibility only.
10. **`submit-claim.html` (Submit Claim)**:
    - Found item selector, secret identifying characteristics, and ownership justification.
    - Policy note emphasizing that administrators explicitly verify all claims.
11. **`my-reports.html` (My Reports)**:
    - Tabular management of personal lost and found reports.
    - Filters for Lost, Found, Pending, Matched, and Resolved.
12. **`my-claims.html` (My Claims)**:
    - Tracking table displaying Claim ID, Item Name, Submission Date, Claim Status (*Pending, Under Review, Approved, Rejected*), and Admin Remarks.
13. **`profile.html` (Student Profile)**:
    - View student registration credentials with modal "Edit Profile" interface.

### Administrator Pages
14. **`admin-login.html` (Admin Login)**:
    - Dedicated authentication interface for campus security and lost property desks.
15. **`admin-dashboard.html` (Admin Dashboard)**:
    - 5 Summary metric cards (*Total Students, Total Lost Items, Total Found Items, Pending Claims, Returned Items*).
    - Quick actions, pending claims queue, recently reported items, and audit trail.
16. **`manage-students.html` (Manage Students)**:
    - Student search by name or registration number.
    - Tabular directory with department, year, email, and "View Student Details" modal.
17. **`manage-items.html` (Manage Items)**:
    - Complete campus inventory table with All, Lost, and Found filters.
18. **`verify-claims.html` (Claim Verification)**:
    - Comprehensive claim inspection panel showing student identity, claimed property, secret marks, and match scores.
    - Modal dialogs for **Approve Claim** and **Reject Claim** with mandatory administrative remarks.
19. **`returns.html` (Return Management)**:
    - Handover tracking with statuses: *Awaiting Handover, Ready for Collection, Returned, Cancelled*.
    - **Confirm Physical Handover** modal enforcing that items are only marked Returned after in-person collection.
20. **`admin-reports.html` (Reports &amp; Exports)**:
    - Administrative reporting engine with Date, Category, and Status filters.
    - Action hooks for **Export CSV** and **Export PDF**.

---

## 🧮 Finalized 100-Point Matching Algorithm Specification

| Factor | Max Points | Scoring Criteria |
| :--- | :---: | :--- |
| **1. Item Name Similarity** | **30** | Textual similarity with tolerance for minor spelling variations. |
| **2. Category Matching** | **30** | Same Category = `30 pts` \| Different Category = `0 pts`. |
| **3. Location Similarity** | **15** | Exact location = `15 pts` \| Same building/campus = `13 pts` \| Nearby area = `10 pts` \| Same city = `6 pts` \| Different city = `0 pts`. |
| **4. Date Similarity** | **15** | Same date = `15 pts` \| Within 1 day = `12 pts` \| Within 3 days = `8 pts` \| Within 7 days = `4 pts` \| &gt;7 days = `0 pts`. |
| **5. Description Similarity** | **10** | Similar description = `10 pts` \| Partially similar = `5 pts` \| Not similar = `0 pts`. |
| **TOTAL** | **100** | **Strong Match (80–100)** \| **Possible Match (60–79)** \| **Weak Match (0–59, not suggested)** |

*Note: The Python Flask backend implements the algorithmic execution. The frontend visually renders the factor breakdown via progress bars in `matches.html`.*

---

## 🗄️ Database Entity Alignment (`findit_final`)

The frontend is architected around the five core tables being reviewed by your teammate in MySQL:

1. **`admin`**: Staff credentials, roles, and administrative verification logs.
2. **`students`**: Student registration, student ID, department, year, email, phone.
3. **`categories`**: Standardized campus categories (*Student ID Cards, Electronics, Bags and Wallets, Books and Notes, Keys and Accessories, Other*).
4. **`items`**: Lost and found property listings, category links, locations, dates, descriptions, image paths, and lifecycle statuses.
5. **`claims`**: Ownership claims, secret proof descriptions, matching references, admin approval statuses, handover timestamps, and remarks.

---

## 🔌 Connecting to Python Flask REST APIs

In [`js/api.js`](file:///c:/Users/Vignesh.karuturi/OneDrive/Desktop/Findit/js/api.js), the centralized `FindItAPI` client maps all future routes:

```javascript
// Example: Pointing to your local Flask development server
window.FINDIT_API_BASE = 'http://127.0.0.1:5000/api/v1';
```

When building your Flask backend, simply drop these files into Flask's default layout:
- Move all `.html` pages into your Flask `templates/` directory.
- Move `css/` and `js/` into your Flask `static/` directory.
- Replace static dummy previews with Jinja2 loops (e.g., `{% for item in items %}`).

---

## 🧪 Manual Testing & Verification Steps

1. **Navigation Check**: Open `index.html` in Chrome, Edge, or Firefox. Navigate across all public header links.
2. **Student Flow**: Test registration form validation on `register.html`, log in on `login.html`, and access `student-dashboard.html`.
3. **Reporting Flow**: Test lost reporting on `report-lost.html` and found reporting on `report-found.html`. Upload a sample photo to verify image preview.
4. **Matching & Claims**: Visit `matches.html` to review the 100-point algorithm visual breakdown. Click "Submit Claim" to test `submit-claim.html`.
5. **Admin Flow**: Access `admin-login.html`, navigate to `admin-dashboard.html`, test claim approval/rejection modals on `verify-claims.html`, and confirm physical handover on `returns.html`.
6. **Mobile Testing**: Resize your browser window below 768px to verify the public hamburger drawer and the dashboard sidebar drawer toggle.
