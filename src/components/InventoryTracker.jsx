import React, { useState } from 'react';
import { 
  Search, 
  PlusCircle, 
  Refrigerator, 
  Snowflake, 
  Package, 
  CheckCircle2, 
  Trash2, 
  Utensils, 
  Calendar, 
  Filter,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { getUrgencyStatus, getDaysUntilExpiry, formatCurrency } from '../utils/helpers';

const InventoryTracker = ({ 
  inventory = [], 
  onMarkConsumed, 
  onLogItemWaste, 
  onDeleteItem, 
  onOpenAddItem, 
  setActiveTab 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter options
  const locations = ['All', 'Fridge', 'Freezer', 'Pantry'];
  const statusOptions = ['All', 'Expiring Soon', 'Fresh', 'Expired'];
  const categories = ['All', 'Produce', 'Dairy', 'Meat', 'Bakery', 'Leftovers', 'Pantry'];

  // Filtering Logic
  const filteredItems = inventory.filter((item) => {
    // Search match
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (item.notes && item.notes.toLowerCase().includes(searchTerm.toLowerCase()));

    // Location match
    const matchesLocation = selectedLocation === 'All' || item.location === selectedLocation;

    // Category match
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

    // Status match
    const days = getDaysUntilExpiry(item.expiryDate);
    let matchesStatus = true;
    if (selectedStatus === 'Expiring Soon') {
      matchesStatus = days >= 0 && days <= 3;
    } else if (selectedStatus === 'Expired') {
      matchesStatus = days < 0;
    } else if (selectedStatus === 'Fresh') {
      matchesStatus = days > 3;
    }

    return matchesSearch && matchesLocation && matchesCategory && matchesStatus;
  }).sort((a, b) => getDaysUntilExpiry(a.expiryDate) - getDaysUntilExpiry(b.expiryDate));

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header & Main Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">Smart Fridge & Pantry Inventory</h1>
          <p className="text-slate-400 text-xs md:text-sm mt-1">
            Track household food items, monitor expiration dates, and prevent waste.
          </p>
        </div>

        <button
          onClick={onOpenAddItem}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs hover:scale-[1.02] transition-all shadow-lg shadow-emerald-500/20"
        >
          <PlusCircle className="w-4 h-4 stroke-[2.5]" />
          <span>Add New Food Item</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-4">
        
        {/* Top Row: Search & Location Tabs */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search items, notes, categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/80 border border-slate-700/80 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          {/* Location Selector Tabs */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 w-full lg:w-auto overflow-x-auto">
            {locations.map((loc) => {
              const isActive = selectedLocation === loc;
              return (
                <button
                  key={loc}
                  onClick={() => setSelectedLocation(loc)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive 
                      ? 'bg-emerald-500 text-slate-950 shadow-md' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {loc === 'Fridge' && <Refrigerator className="w-3.5 h-3.5" />}
                  {loc === 'Freezer' && <Snowflake className="w-3.5 h-3.5" />}
                  {loc === 'Pantry' && <Package className="w-3.5 h-3.5" />}
                  <span>{loc}</span>
                </button>
              );
            })}
          </div>

        </div>

        {/* Bottom Row: Status & Category Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/60">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Filter className="w-3.5 h-3.5 text-emerald-400" />
            <span>Filters:</span>
          </div>

          {/* Status Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {statusOptions.map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  selectedStatus === st
                    ? 'bg-slate-700 text-slate-100 border border-slate-600'
                    : 'bg-slate-900/60 text-slate-400 hover:bg-slate-800'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="h-4 w-px bg-slate-800 hidden sm:block"></div>

          {/* Category Select */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>Category: {cat}</option>
            ))}
          </select>
          
          <span className="text-xs text-slate-400 ml-auto">
            Showing <strong className="text-slate-200">{filteredItems.length}</strong> of {inventory.length} items
          </span>
        </div>

      </div>

      {/* Inventory Item Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="py-12 text-center glass-panel rounded-3xl border border-slate-800 space-y-3">
          <AlertCircle className="w-12 h-12 text-slate-500 mx-auto opacity-70" />
          <h3 className="text-base font-bold text-slate-200">No matching food items found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search query, location tab, or category filters.
          </p>
          <button
            onClick={onOpenAddItem}
            className="px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold hover:bg-emerald-500/20 inline-flex items-center gap-1.5 transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Item Now</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item) => {
            const urgency = getUrgencyStatus(item.expiryDate);
            return (
              <div 
                key={item.id}
                className="glass-panel glass-panel-hover p-4 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-3 relative group"
              >
                {/* Top Row: Emoji, Name, Category */}
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl p-2 rounded-xl bg-slate-900/90 border border-slate-800">{item.imageEmoji || '📦'}</span>
                      <div>
                        <h4 className="font-bold text-sm text-slate-100 line-clamp-1">{item.name}</h4>
                        <span className="inline-block text-[10px] uppercase font-semibold text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded-md mt-0.5">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="text-slate-500 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Delete item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Quantity & Location Details */}
                  <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
                    <span className="font-medium bg-slate-900/60 px-2 py-1 rounded-lg border border-slate-800">
                      {item.quantity} {item.unit} ({item.weightKg} kg)
                    </span>
                    <span className="text-slate-400 flex items-center gap-1">
                      {item.location === 'Fridge' && <Refrigerator className="w-3 h-3 text-cyan-400" />}
                      {item.location === 'Freezer' && <Snowflake className="w-3 h-3 text-blue-400" />}
                      {item.location === 'Pantry' && <Package className="w-3 h-3 text-amber-400" />}
                      <span>{item.location}</span>
                    </span>
                  </div>

                  {/* Expiry Urgency Badge */}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Calendar className="w-3 h-3" />
                      <span>{item.expiryDate}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${urgency.badgeClass}`}>
                      {urgency.label}
                    </span>
                  </div>

                  {item.notes && (
                    <p className="text-[11px] text-slate-400 bg-slate-950/40 p-2 rounded-lg mt-2 line-clamp-2 italic border border-slate-800/40">
                      "{item.notes}"
                    </p>
                  )}
                </div>

                {/* Quick Action Footer Buttons */}
                <div className="pt-2 border-t border-slate-800/60 flex items-center gap-1.5">
                  <button
                    onClick={() => onMarkConsumed(item.id)}
                    className="flex-1 py-1.5 px-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 text-xs font-semibold flex items-center justify-center gap-1 transition-all"
                    title="Mark item as consumed"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Eaten</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('recipes')}
                    className="py-1.5 px-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-xs font-semibold flex items-center justify-center gap-1 transition-all"
                    title="Cook in recipe"
                  >
                    <Utensils className="w-3.5 h-3.5 text-amber-400" />
                  </button>

                  <button
                    onClick={() => onLogItemWaste(item)}
                    className="py-1.5 px-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/20 text-xs font-semibold flex items-center justify-center gap-1 transition-all"
                    title="Log as wasted"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-400" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default InventoryTracker;
