# 🧾 Invoice Management App — Frontend Wizards Stage 2

A professional, full-stack-ready Invoice Management Application built with **React**. This project features a complex UI with nested state management, a responsive "drawer" form system, and persistent data storage.

## 🚀 Live Demo

**[Insert Your Vercel/Netlify Link Here]**

---

## 🛠 Tech Stack & Architecture

- **Frontend:** React.js (Functional Components & Hooks)
- **State Management:** Context API (for global Invoice and Theme state)
- **Styling:** CSS Modules (Standard CSS with scoped scoping)
- **Icons:** React Icons (`io5` library)
- **Persistence:** LocalStorage API
- **Routing:** React Router v6

### Architecture Note

The application is structured into a **Core Layout** that persists the Sidebar/Navigation, while the **Context Provider** wraps the routing tree to ensure data consistency between the List View, Detail View, and the Creation Form.

---

## ✨ Features Implemented

### 1. Full CRUD Logic

- **Create:** Responsive slide-out form with dynamic item listing.
- **Read:** Dashboard with status-specific styling and detailed individual invoice pages.
- **Update:** Pre-filled edit state for existing invoices.
- **Delete:** (Integration in progress) Functionality to remove records from global state.

### 2. Complex Form System

- Handles nested objects for **Bill From** and **Bill To** addresses.
- **Dynamic Item List:** Users can add/remove items; totals are calculated automatically.
- **Unique ID Generation:** A custom utility generates 6-character alpha-numeric IDs (e.g., `RT3080`) per Figma requirements.

### 3. Fully Responsive Design

- **Desktop (1024px+):** Sidebar fixed to the left; Form slides out from the left.
- **Tablet (768px+):** Sidebar moves to the top; Form takes up a centered drawer.
- **Mobile (320px+):** Full-screen form overlay; optimized "Item List" grid stack.

---

## 📋 Roadmap: Pending Requirements

_The following features are currently being finalized to fulfill all Stage 2 criteria:_

### 1. Form Validation (Work in Progress)

- Visual error states for required fields (e.g., red borders on empty inputs).
- Regex validation for the `Client Email` field.
- Blocking submission if the `Item List` is empty.

### 2. Status & Filtering Logic

- **Mark as Paid:** A functional button in the Detail View to update status from `Pending` to `Paid`.
- **Save as Draft:** Logic to allow users to save invoices without full validation.
- **Filter Dropdown:** A checkbox-based filter to toggle visibility between Draft, Pending, and Paid invoices.

### 3. Theme Toggle (Dark Mode)

- Currently implementing a `ThemeContext` to switch between Light and Dark palettes based on the provided root variables.

### 4. Accessibility (A11y)

- Adding `aria-labels` to all icon buttons.
- Focus trapping for the Form Modal.
- Keyboard support (Esc key to close the drawer).

---

## ⚙️ Setup & Installation

1. **Clone the repo:**
   ```bash
   git clone [https://github.com/your-username/invoice-app.git](https://github.com/your-username/invoice-app.git)
   ```
