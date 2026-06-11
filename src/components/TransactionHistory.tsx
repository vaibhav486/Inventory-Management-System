import { useInventory } from '../context/InventoryContext';
import { 
  History, 
  Trash2, 
  PlusCircle, 
  ArrowUpRight, 
  ArrowDownLeft, 
  RefreshCw, 
  FileMinus 
} from 'lucide-react';

export default function TransactionHistory() {
  const { transactions, clearTransactions } = useInventory();

  const getIcon = (type: string) => {
    switch (type) {
      case 'ADD':
        return <PlusCircle className="h-4 w-4 text-blue-500" />;
      case 'RESTOCK':
        return <ArrowUpRight className="h-4 w-4 text-green-500" />;
      case 'DISPATCH':
        return <ArrowDownLeft className="h-4 w-4 text-orange-500" />;
      case 'UPDATE':
        return <RefreshCw className="h-4 w-4 text-slate-500" />;
      case 'DELETE':
        return <FileMinus className="h-4 w-4 text-red-500" />;
      default:
        return <History className="h-4 w-4 text-slate-500" />;
    }
  };

  const getBadgeClass = (type: string) => {
    switch (type) {
      case 'ADD':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'RESTOCK':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'DISPATCH':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'UPDATE':
        return 'bg-slate-50 text-slate-700 border-slate-200';
      case 'DELETE':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  const formatType = (type: string) => {
    switch (type) {
      case 'ADD':
        return 'Product Created';
      case 'RESTOCK':
        return 'Stock In (Restock)';
      case 'DISPATCH':
        return 'Stock Out (Dispatch)';
      case 'UPDATE':
        return 'Details Updated';
      case 'DELETE':
        return 'Product Removed';
      default:
        return type;
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <History className="h-5 w-5 text-indigo-600" />
            Stock Movement History
          </h3>
          <p className="text-xs text-slate-500">Live audit log of all stock adjustments</p>
        </div>
        {transactions.length > 0 && (
          <button
            onClick={clearTransactions}
            className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors shadow-sm"
            title="Clear history logs"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Log
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto max-h-[400px] pr-2 space-y-3 scrollbar-thin scrollbar-thumb-slate-200">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
            <History className="h-8 w-8 mb-2 text-slate-300 stroke-[1.5]" />
            <p className="text-sm font-medium">No stock updates recorded yet.</p>
            <p className="text-xs text-slate-400 mt-0.5">Transactions appear as you modify stock levels.</p>
          </div>
        ) : (
          <div className="relative border-l border-slate-100 ml-3.5 space-y-4 py-2">
            {transactions.map((tx) => (
              <div key={tx.id} className="relative pl-6 group">
                {/* Timeline node */}
                <div className={`absolute -left-3 top-1 flex h-6 w-6 items-center justify-center rounded-full border bg-white shadow-sm transition-transform group-hover:scale-115 ${
                  tx.type === 'DELETE' ? 'border-red-200' : 
                  tx.type === 'RESTOCK' ? 'border-green-200' :
                  tx.type === 'DISPATCH' ? 'border-orange-200' : 'border-slate-200'
                }`}>
                  {getIcon(tx.type)}
                </div>

                {/* Log content */}
                <div className="rounded-lg border border-slate-100 bg-white p-3 shadow-sm hover:shadow-md transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-slate-800 text-sm">{tx.productName}</span>
                    <span className="text-xs text-slate-400">{tx.timestamp}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    <span className={`inline-flex rounded-full border px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wide ${getBadgeClass(tx.type)}`}>
                      {formatType(tx.type)}
                    </span>
                    {(tx.type === 'RESTOCK' || tx.type === 'DISPATCH' || tx.type === 'ADD' || tx.type === 'DELETE') && (
                      <span className={`font-semibold ${tx.quantityChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {tx.quantityChange > 0 ? `+${tx.quantityChange}` : tx.quantityChange} units
                      </span>
                    )}
                  </div>
                  {tx.note && (
                    <p className="mt-2 text-xs text-slate-500 italic bg-slate-50 p-1.5 rounded border border-slate-100">
                      {tx.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
