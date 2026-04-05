# Finance Intelligence Dashboard

## Overview
A responsive, interactive finance dashboard designed to evaluate frontend architecture, state management, and data-driven UI design. The focus of this application is on performance, clean component boundaries, and strict separation of domain logic from the presentation layer.

## Features

- Dashboard summary (Income, Expenses, Top Category)
- Monthly income vs expense trends (Recharts)
- Transaction management (list, filter, search)
- Dynamic filtering (category, type, search)
- Fully responsive (table on desktop, cards on mobile)
- Role-based UI (Viewer vs Admin)

## Tech Stack
* **Frontend:** React + TypeScript (Vite)
* **State Management:** Zustand
* **Styling:** Tailwind CSS
* **Data Visualization:** Recharts
* **Formatting:** Native `Intl.NumberFormat`

## UI / UX

- Dark themed dashboard using Tailwind CSS
- Clean spacing and responsive layout
- Graceful handling of empty states
- Consistent currency formatting across UI

## Architectural Decisions

### 1. State Separation (Avoiding the "God Store")
State is explicitly split into two stores to maintain domain boundaries:
* `useUserStore`: Handles session/UI state (Role toggle).
* `useFinanceStore`: Handles pure domain data (Transactions, Filters, CRUD actions).

### 2. Pure Analytics Engine
The `calculateInsights` function is extracted as a pure utility function outside the React tree. 
* **Why:** This prevents expensive array reductions from blocking the render cycle. It handles chronological sorting and floating-point math securely before the data ever touches a charting component.

### 3. Memoized Data Flow
Filtering logic (`search`, `category`, `type`) is wrapped in a `useMemo` hook at the controller level (`App.tsx`). The derived `filteredTransactions` array cascades down to the tables, summary cards, and charts, ensuring that expensive UI components only re-render when the underlying data actually changes.

## Security Note: Role-Based Access Control (RBAC)
This dashboard implements a **Viewer** and **Admin** role toggle. 
* **Disclaimer:** This is purely a client-side UI simulation for the sake of the evaluation. In a real-world, production environment, frontend role checks are strictly for UX (hiding/showing buttons). Actual authorization and data mutation rights must be enforced on the backend via verified session tokens (e.g., JWT claims) to prevent unauthorized API requests.

## Future Improvements

- Persistent storage (localStorage / API)
- Edit transaction functionality
- Authentication & real RBAC
- Export to CSV
- Light/Dark theme toggle

## Getting Started

### Prerequisites
* Node.js (v18+ recommended)

### Installation
```bash
# Clone the repository
git clone https://github.com/Adityaganesh04/finance-dashboard.git

# Navigate into the directory
cd finance-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev