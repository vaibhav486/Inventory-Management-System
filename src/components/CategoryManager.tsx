import { useState } from 'react';
import { Category } from '../types';
import { useInventory } from '../context/InventoryContext';
import { Edit2, Trash2 } from 'lucide-react';

export default function CategoryManager() {
  const { categories, addCategory, updateCategory, deleteCategory } = useInventory();
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryName, setCategoryName] = useState('');
  const [selectedColor, setSelectedColor] = useState('bg-blue-500');

  const colorOptions = [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-orange-500',
  ];

  const handleSave = () => {
    if (!categoryName.trim()) return;
    if (editingCategory) {
      updateCategory(editingCategory.id, { name: categoryName, color: selectedColor });
      setEditingCategory(null);
    } else {
      addCategory({ name: categoryName, color: selectedColor });
    }
    setCategoryName('');
    setSelectedColor('bg-blue-500');
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Inventory Categories</h3>
          <p className="text-xs text-slate-500">Group and color-code your products</p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingCategory(null);
            setCategoryName('');
            setSelectedColor('bg-blue-500');
          }}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
        >
          Add Category
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 shadow-inner">
          <h4 className="text-sm font-medium text-slate-700">
            {editingCategory ? 'Edit Category' : 'Create New Category'}
          </h4>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              placeholder="Category name (e.g. Hardware)"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 bg-white text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-500">Select Badge Color</label>
            <div className="flex flex-wrap gap-2">
              {colorOptions.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`h-6 w-6 rounded-full cursor-pointer transition-all duration-150 border-2 ${
                    selectedColor === color
                      ? 'scale-125 border-slate-800 shadow-md ring-2 ring-indigo-200'
                      : 'border-transparent hover:scale-110'
                  } ${color}`}
                  title={color.replace('bg-', '').replace('-500', '')}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              onClick={handleSave}
              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors"
            >
              Save Category
            </button>
            <button
              onClick={() => {
                setShowForm(false);
                setEditingCategory(null);
                setCategoryName('');
                setSelectedColor('bg-blue-500');
              }}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <div
            key={category.id}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 pl-2.5 pr-2 py-1 text-sm shadow-sm transition-all hover:border-slate-300 hover:bg-slate-100"
          >
            <span className={`h-3 w-3 rounded-full ${category.color} shadow-sm`}></span>
            <span className="font-medium text-slate-700">{category.name}</span>
            <div className="flex items-center gap-1 ml-1 border-l border-slate-200 pl-1.5">
              <button
                onClick={() => {
                  setEditingCategory(category);
                  setCategoryName(category.name);
                  setSelectedColor(category.color);
                  setShowForm(true);
                }}
                className="text-slate-400 hover:text-indigo-600 transition-colors p-0.5 rounded hover:bg-slate-200"
                title="Edit category"
              >
                <Edit2 className="h-3 w-3" />
              </button>
              <button
                onClick={() => deleteCategory(category.id)}
                className="text-slate-400 hover:text-red-600 transition-colors p-0.5 rounded hover:bg-slate-200"
                title="Delete category"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}