# Inventory OS 📦
INTERN ID:-CITS3485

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

---

## 📁 Project Structure

```
inventory_management-system/
├── src/
│   ├── components/          # React UI components
│   │   ├── CategoryManager.tsx       # Manage product categories
│   │   ├── ProductForm.tsx           # Add/Edit products
│   │   ├── ProductList.tsx           # Display product catalog
│   │   ├── StatsCard.tsx             # Statistics display
│   │   └── TransactionHistory.tsx    # Audit log view
│   ├── context/
│   │   └── InventoryContext.tsx      # Global state management
│   ├── utils/
│   │   └── cn.ts                     # Utility functions
│   ├── types.ts                      # TypeScript type definitions
│   ├── App.tsx                       # Main app component
│   ├── main.tsx                      # App entry point
│   └── index.css                     # Global styles
├── index.html                        # HTML template
├── package.json                      # Dependencies & scripts
├── tsconfig.json                     # TypeScript config
├── vite.config.ts                    # Vite configuration
├── README.md                         # This file
└── .gitignore                        # Git ignore rules
```

---

## 🎯 How to Use

1. **Create Categories**: Click "Add Category" to create custom categories with assigned colors
2. **Add Products**: Click "Add Product" to create new inventory items with details (name, category, price, cost, SKU, location, min/max stock)
3. **Manage Stock**: Use "Stock In" and "Stock Out" buttons to adjust inventory quantities
4. **Monitor Low Stock**: Enable the "Low Stock" filter to quickly identify items below minimum thresholds
5. **View Audit Log**: Check the Transaction History section to see all inventory movements with timestamps
6. **Export Data**: Click "Export CSV" to download a spreadsheet of your current inventory
7. **Reset Data**: Use the reset buttons to clear logs or restore demo data

---

## 🔧 Development Tips

* **Hot Module Replacement (HMR)**: Vite provides fast refresh during development—changes will reflect instantly in the browser
* **TypeScript Strict Mode**: Enabled for better type safety and IDE support
* **Tailwind CSS Utilities**: Use Tailwind classes for responsive, mobile-first styling
* **localStorage Persistence**: All data persists across browser sessions automatically

---

## 📝 Notes

* Data is stored in browser's **localStorage** and is specific to each browser/domain
* Clearing browser data will erase inventory records—consider exporting CSV backups regularly
* No internet connection required after initial load—fully functional offline

---

## 🤝 Support

For issues or feature requests, please refer to the project documentation or contact the development team.

---

## 📄 License

This project is part of the CITS3485 course assignment.
