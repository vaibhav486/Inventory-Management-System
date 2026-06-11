# Inventory OS 📦

A lightweight, local-first **Inventory Control & Audit Logging** dashboard designed for warehouses, stores, and personal inventory management.

## 🚀 Key Features

* **LocalStorage Database Persistence**: Your inventory is saved directly in your web browser. No external database or cloud setup is required.
* **Audit Timeline Log**: Tracks all stock entries, category updates, restocks, dispatches, and deletions with details and timestamps.
* **Harmonious Color Categories**: Create, color-code, edit, or delete custom categories.
* **Low Stock Quick Filtering**: A quick-toggle checkbox filters catalog items that are at or below their set minimum stock thresholds.
* **CSV Spreadsheet Export**: Click "Export CSV" to instantly download a spreadsheet report of your current catalog.
* **System Reset & Clears**: Dedicated buttons to wipe transaction logs or completely restore original demo defaults.

---

## 📸 Project Screenshots

### Dashboard Overview
Shows the full responsive layout including key statistics cards, the category management grid, the product catalog table, and the live stock movement timeline log.
![Inventory OS Dashboard](./screenshots/dashboard.png)

### Low Stock Filter Active
Quickly filters catalog items, isolating products that have dropped below their minimum stock threshold.
![Low Stock Filtering](./screenshots/low_stock_filter.png)

### Stock Movement Audit Log
Displays a live history of stock updates including restock (Stock In) and dispatch (Stock Out) logs.
![Stock Movement Timeline](./screenshots/timeline_restock.png)

### Product Creation Form
Detailed dialog modal overlay supporting categories, prices, costs, location codes, and stock boundaries.
![Adding Products](./screenshots/microwave_added.png)

---

## 🛠️ Technology Stack

* **Frontend Framework**: [React 19](https://react.dev/)
* **Build System & Dev Server**: [Vite 7](https://vite.dev/)
* **Styling Engine**: [Tailwind CSS v4](https://tailwindcss.com/) (using `@tailwindcss/vite` plugin)
* **Programming Language**: [TypeScript](https://www.typescriptlang.org/)
* **Icons**: [Lucide React](https://lucide.dev/)
* **Data Storage**: Web Storage API (`localStorage`)

---

## 💻 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended).

### Running the Project Locally

1. **Clone or navigate to the repository directory**:
   ```bash
   cd "c:\Users\ASUS\Documents\my new project\inventory_management-system"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   This will boot the Vite dev server and print the local URL (usually `http://localhost:5173/`).

4. **Open the browser**:
   Navigate to the local URL (e.g. `http://localhost:5173/`) to access the dashboard.

### Additional Scripts

* **Build for Production**:
  ```bash
  npm run build
  ```
  Generates a production bundle in the `dist/` directory.

* **Preview Production Build**:
  ```bash
  npm run preview
  ```
  Runs a local server to preview the built production bundle.
