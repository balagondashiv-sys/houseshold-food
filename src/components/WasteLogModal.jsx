import React, { useState, useEffect } from 'react';
import { X, Trash2, Leaf, AlertCircle, DollarSign, Calculator } from 'lucide-react';
import { calculateCO2Impact } from '../utils/helpers';

const WasteLogModal = ({ isOpen, onClose, initialItem = null, onLogWaste }) => {
  if (!isOpen) return null;

  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    itemName: '',
    category: 'Produce',
    quantity: 1,
    unit: 'pcs',
    weightKg: 0.25,
    cost: 3.00,
    reason: 'Expired',
    date: todayStr,
    notes: ''
  });

  useEffect(() => {
    if (initialItem) {
      setFormData({
        itemName: initialItem.name || '',
        category: initialItem.category || 'Produce',
        quantity: initialItem.quantity || 1,
        unit: initialItem.unit || 'pcs',
        weightKg: initialItem.weightKg || 0.25,
        cost: initialItem.cost || 3.00,
        reason: 'Expired',
        date: todayStr,
        notes: initialItem.notes || ''
      });
    }
  }, [initialItem]);

  const co2ImpactKg = calculateCO2Impact(formData.category, formData.weightKg);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.itemName.trim()) return;

    onLogWaste({
      ...formData,
      id: `log-${Date.now()}`,
      weightKg: parseFloat(formData.weightKg) || 0.2,
      cost: parseFloat(formData.cost) || 2.50,
      co2ImpactKg
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Log Food Waste Entry</h2>
              <p className="text-xs text-slate-400">Record wasted food to track household causes & costs</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Real-time CO2 Impact Calculator Box */}
        <div className="bg-gradient-to-r from-slate-950 to-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Leaf className="w-5 h-5 text-teal-400" />
            <div>
              <span className="text-xs font-semibold text-slate-300 block">Est. Carbon Footprint</span>
              <span className="text-xs text-slate-400">Based on {formData.category} ({formData.weightKg} kg)</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-lg font-extrabold text-teal-300">{co2ImpactKg} kg</span>
            <span className="text-[10px] text-slate-400 block">CO₂ equivalent</span>
          </div>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Row 1: Item Name */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Item Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Molded Strawberries"
              value={formData.itemName}
              onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Row 2: Category & Primary Waste Reason */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-red-500"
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
              <label className="text-xs font-semibold text-slate-300 block mb-1">Primary Reason for Waste</label>
              <select
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-red-500"
              >
                <option value="Expired">Past Expiry Date</option>
                <option value="Spoiled/Molded">Spoiled / Molded</option>
                <option value="Stale/Hard">Stale / Texture Lost</option>
                <option value="Cooked Too Much">Cooked Too Much</option>
                <option value="Improper Storage">Improper Storage</option>
                <option value="Plate Waste">Left on Plate</option>
              </select>
            </div>
          </div>

          {/* Row 3: Weight, Cost & Date */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Weight (kg)</label>
              <input
                type="number"
                step="0.05"
                min="0.01"
                required
                value={formData.weightKg}
                onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Cost Lost ($)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                required
                value={formData.cost}
                onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Date</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Row 4: Notes */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Notes / Prevention Plan</label>
            <input
              type="text"
              placeholder="e.g. Forgot in crisper drawer behind orange bag"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-red-500"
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
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-500/20 hover:scale-[1.02] transition-all flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              <span>Log Waste Entry</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default WasteLogModal;
