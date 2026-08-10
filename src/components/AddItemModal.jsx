import React, { useState } from 'react';
import { X, PlusCircle, Sparkles, Calendar, DollarSign, Tag, Refrigerator } from 'lucide-react';
import { foodPresets } from '../data/initialData';

const AddItemModal = ({ isOpen, onClose, onAddItem }) => {
  if (!isOpen) return null;

  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    name: '',
    category: 'Produce',
    location: 'Fridge',
    quantity: 1,
    unit: 'pcs',
    weightKg: 0.3,
    cost: 3.00,
    purchaseDate: todayStr,
    expiryDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    notes: '',
    imageEmoji: '🥦'
  });

  const handlePresetSelect = (preset) => {
    const expDate = new Date(Date.now() + preset.shelfDays * 86400000).toISOString().split('T')[0];
    setFormData({
      ...formData,
      name: preset.name,
      category: preset.category,
      unit: preset.defaultUnit,
      weightKg: preset.avgWeightKg,
      cost: preset.avgCost,
      expiryDate: expDate,
      imageEmoji: preset.emoji
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    onAddItem({
      ...formData,
      id: `inv-${Date.now()}`,
      weightKg: parseFloat(formData.weightKg) || 0.2,
      cost: parseFloat(formData.cost) || 2.50,
      quantity: parseFloat(formData.quantity) || 1
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Add Food to Inventory</h2>
              <p className="text-xs text-slate-400">Track food shelf life and prevent waste</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Food Presets Bar */}
        <div>
          <label className="text-xs font-semibold text-slate-400 flex items-center gap-1 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Quick Select Common Items</span>
          </label>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {foodPresets.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => handlePresetSelect(preset)}
                className="px-2.5 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-200 hover:border-emerald-500/50 hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap transition-all"
              >
                <span>{preset.emoji}</span>
                <span>{preset.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Row 1: Name & Emoji */}
          <div className="grid grid-cols-4 gap-3">
            <div className="col-span-3">
              <label className="text-xs font-semibold text-slate-300 block mb-1">Item Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Organic Strawberries"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Emoji</label>
              <input
                type="text"
                maxLength={2}
                value={formData.imageEmoji}
                onChange={(e) => setFormData({ ...formData, imageEmoji: e.target.value })}
                className="w-full text-center py-2 rounded-xl bg-slate-950 border border-slate-800 text-lg text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Row 2: Category & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="Produce">Produce (Fruit/Veg)</option>
                <option value="Dairy">Dairy & Eggs</option>
                <option value="Meat">Meat & Seafood</option>
                <option value="Bakery">Bakery & Bread</option>
                <option value="Leftovers">Cooked Leftovers</option>
                <option value="Pantry">Pantry / Dry Goods</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Storage Location</label>
              <select
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="Fridge">Fridge ❄️</option>
                <option value="Freezer">Freezer 🧊</option>
                <option value="Pantry">Pantry 📦</option>
              </select>
            </div>
          </div>

          {/* Row 3: Quantity, Unit, Weight & Cost */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Quantity</label>
              <input
                type="number"
                step="any"
                min="0.1"
                required
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Unit</label>
              <input
                type="text"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                placeholder="pcs, grams, liter"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Weight (kg)</label>
              <input
                type="number"
                step="0.05"
                min="0.01"
                required
                value={formData.weightKg}
                onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Cost ($)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                required
                value={formData.cost}
                onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Row 4: Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Purchase Date</label>
              <input
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Expiry Date *</label>
              <input
                type="date"
                required
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Row 5: Notes */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Storage Notes (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Keep in crisper drawer in sealed container"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition-all"
            >
              Save Food Item
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddItemModal;
