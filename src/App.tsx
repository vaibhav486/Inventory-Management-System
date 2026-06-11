import { Package, TrendingUp, AlertTriangle, DollarSign, RotateCcw } from 'lucide-react';
import { InventoryProvider, useInventory } from './context/InventoryContext';
import StatsCard from './components/StatsCard';
import ProductList from './components/ProductList';
import CategoryManager from './components/CategoryManager';
import TransactionHistory from './components/TransactionHistory';

function Dashboard() {
  const { products, categories, resetInventory } = useInventory();

  const totalProducts = products.length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const lowStockItems = products.filter((p) => p.quantity <= p.minStock).length;
  const totalCategories = [...new Set(products.map((p) => p.category))].length;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-10 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 shadow-md">
              <Package className="h-6 w-6 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight sm:text-2xl">
                Inventory OS
              </h1>
              <p className="text-xs text-slate-500">Professional Stock Control & Auditing Tool</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Products"
            value={totalProducts}
            icon={<Package className="h-6 w-6 text-indigo-600" />}
          />
          <StatsCard
            title="Total Value"
            value={`$${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            icon={<DollarSign className="h-6 w-6 text-green-600" />}
          />
          <StatsCard
            title="Low Stock Items"
            value={lowStockItems}
            icon={<AlertTriangle className="h-6 w-6 text-red-600 animate-bounce" />}
            trend={lowStockItems > 0 ? `${lowStockItems} items require restock` : 'All items stocked'}
            trendUp={lowStockItems === 0}
          />
          <StatsCard
            title="Categories"
            value={totalCategories}
            icon={<TrendingUp className="h-6 w-6 text-blue-600" />}
          />
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Category Manager */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <CategoryManager />
            </div>

            {/* Product List */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-slate-900">Product Catalog</h2>
                <p className="text-xs text-slate-500">Add, edit, or delete items inside your warehouse</p>
              </div>
              <ProductList categories={categories} />
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            {/* Transaction History Log */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <TransactionHistory />
            </div>

            {/* Settings & Reset Panel */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-white to-slate-50">
              <h3 className="text-sm font-semibold text-slate-900">Database Tools</h3>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                Reset your application local database back to its initial demo state.
              </p>
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to restore the database to its default settings? This will delete all custom entries and logs.')) {
                    resetInventory();
                  }
                }}
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 py-2.5 text-xs font-semibold text-red-700 hover:text-red-800 transition-colors shadow-sm"
                title="Reset application to defaults"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset System Defaults
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <InventoryProvider>
      <Dashboard />
    </InventoryProvider>
  );
}