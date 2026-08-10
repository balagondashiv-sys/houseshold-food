import React from 'react';
import { 
  DollarSign, 
  Trash2, 
  Leaf, 
  AlertTriangle, 
  CheckCircle2, 
  Utensils, 
  ArrowRight, 
  PlusCircle,
  Lightbulb,
  Sparkles,
  TrendingDown,
  Clock,
  ShieldAlert
} from 'lucide-react';
import { getDaysUntilExpiry, getUrgencyStatus, formatCurrency } from '../utils/helpers';

const Dashboard = ({ 
  inventory = [], 
  wasteLogs = [], 
  ecoScore, 
  streakDays,
  setActiveTab,
  onOpenAddItem,
  onOpenLogWaste,
  onMarkConsumed,
  onLogItemWaste
}) => {
  // Calculations
  const expiringItems = inventory.filter(item => {
    const days = getDaysUntilExpiry(item.expiryDate);
    return days <= 2;
  }).sort((a, b) => getDaysUntilExpiry(a.expiryDate) - getDaysUntilExpiry(b.expiryDate));

  const totalWastedCost = wasteLogs.reduce((acc, log) => acc + (parseFloat(log.cost) || 0), 0);
  const totalWastedWeightKg = wasteLogs.reduce((acc, log) => acc + (parseFloat(log.weightKg) || 0), 0);
  const totalCO2Impact = wasteLogs.reduce((acc, log) => acc + (parseFloat(log.co2ImpactKg) || 0), 0);

  // Estimate prevented money saved (assuming items consumed before expiry)
  const estimatedSavedMoney = (inventory.length * 4.25) + (streakDays * 3.5);
  const totalCO2Saved = (estimatedSavedMoney * 0.8).toFixed(1);

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/40 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 -mb-12 w-48 h-48 bg-teal-500/10 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Household Eco Impact Center</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
              Keep Food Fresh, <span className="gradient-text-emerald">Save Money</span> & Reduce Waste
            </h1>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              You currently have <strong className="text-emerald-400 font-semibold">{inventory.length} items</strong> tracked in your fridge and pantry. 
              {expiringItems.length > 0 ? (
                <span className="text-amber-300 font-medium"> {expiringItems.length} items need your attention before expiry!</span>
              ) : (
                <span> All items are in safe freshness window! 🎉</span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenAddItem}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition-all"
            >
              <PlusCircle className="w-4 h-4 stroke-[2.5]" />
              <span>Add Food Item</span>
            </button>

            <button
              onClick={() => setActiveTab('recipes')}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-sm transition-all"
            >
              <Utensils className="w-4 h-4 text-emerald-400" />
              <span>Rescue Recipes</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Saved Value */}
        <div className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Est. Money Saved</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl md:text-3xl font-extrabold text-emerald-400">
              {formatCurrency(estimatedSavedMoney)}
            </div>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
              <span>Prevented food spoilage</span>
            </p>
          </div>
        </div>

        {/* KPI 2: Total Wasted Cost */}
        <div className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Food Wasted Cost</span>
            <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
              <Trash2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl md:text-3xl font-extrabold text-slate-100">
              {formatCurrency(totalWastedCost)}
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Across <strong className="text-slate-300">{wasteLogs.length} logged items</strong> ({totalWastedWeightKg.toFixed(1)} kg)
            </p>
          </div>
        </div>

        {/* KPI 3: Carbon Footprint */}
        <div className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">CO₂ Footprint</span>
            <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
              <Leaf className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl md:text-3xl font-extrabold text-teal-300">
              {totalCO2Impact.toFixed(1)} <span className="text-sm font-semibold text-slate-400">kg CO₂e</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Avoided: ~{totalCO2Saved} kg emissions
            </p>
          </div>
        </div>

        {/* KPI 4: Eco Score */}
        <div className="glass-panel glass-panel-hover p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Eco Score Rating</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl md:text-3xl font-extrabold text-amber-300">{ecoScore}</span>
              <span className="text-xs text-slate-400">/ 100</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-amber-500 to-emerald-400 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${ecoScore}%` }}
              ></div>
            </div>
          </div>
        </div>

      </div>

      {/* Urgent Expiry Action Section */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Items Expiring Soon</h2>
              <p className="text-xs text-slate-400">Action items to consume or cook within the next 48 hours</p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('inventory')}
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
          >
            <span>View Full Inventory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {expiringItems.length === 0 ? (
          <div className="py-8 text-center bg-slate-900/40 rounded-2xl border border-dashed border-slate-800">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2 opacity-80" />
            <h3 className="text-sm font-bold text-slate-200">No urgent food waste risks right now!</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
              All your items have plenty of shelf-life remaining. Keep up the good kitchen management!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {expiringItems.map((item) => {
              const status = getUrgencyStatus(item.expiryDate);
              return (
                <div 
                  key={item.id} 
                  className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-3 hover:border-slate-700 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl p-2 rounded-xl bg-slate-800/80">{item.imageEmoji || '🥦'}</span>
                      <div>
                        <h4 className="font-bold text-sm text-slate-100">{item.name}</h4>
                        <p className="text-xs text-slate-400">{item.quantity} {item.unit} • {item.location}</p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${status.badgeClass}`}>
                      {status.label}
                    </span>
                  </div>

                  {item.notes && (
                    <p className="text-xs text-slate-400 bg-slate-950/50 p-2 rounded-lg italic">
                      "{item.notes}"
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => onMarkConsumed(item.id)}
                      className="flex-1 py-1.5 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Eaten!</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('recipes')}
                      className="py-1.5 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-xs font-semibold flex items-center gap-1 transition-all"
                      title="Cook recipe with this"
                    >
                      <Utensils className="w-3.5 h-3.5" />
                      <span>Cook</span>
                    </button>

                    <button
                      onClick={() => onLogItemWaste(item)}
                      className="py-1.5 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/20 text-xs font-semibold flex items-center gap-1 transition-all"
                      title="Log as waste"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Feature Grid & Tip of the Day */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Quick Actions Grid */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-bold text-slate-200">Household Zero-Waste Tools</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div 
              onClick={() => setActiveTab('inventory')}
              className="glass-panel glass-panel-hover p-5 rounded-2xl cursor-pointer border border-slate-800 group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-110 transition-transform">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-100">Smart Expiry Tracker</h4>
              <p className="text-xs text-slate-400 mt-1">Organize fridge & pantry items with automatic expiration countdowns.</p>
            </div>

            <div 
              onClick={() => setActiveTab('recipes')}
              className="glass-panel glass-panel-hover p-5 rounded-2xl cursor-pointer border border-slate-800 group"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
                <Utensils className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-100">Rescue Recipes AI</h4>
              <p className="text-xs text-slate-400 mt-1">Transform wilting produce and leftovers into delicious zero-waste meals.</p>
            </div>

            <div 
              onClick={() => setActiveTab('analytics')}
              className="glass-panel glass-panel-hover p-5 rounded-2xl cursor-pointer border border-slate-800 group"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-3 group-hover:scale-110 transition-transform">
                <TrendingDown className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-100">Waste Analytics Hub</h4>
              <p className="text-xs text-slate-400 mt-1">Visualize financial costs, waste causes, and download CSV log reports.</p>
            </div>

            <div 
              onClick={() => setActiveTab('preservation')}
              className="glass-panel glass-panel-hover p-5 rounded-2xl cursor-pointer border border-slate-800 group"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-100">Food Preservation Guide</h4>
              <p className="text-xs text-slate-400 mt-1">Master fridge temperature zones and double the shelf life of your food.</p>
            </div>

          </div>
        </div>

        {/* Right: Eco Tip of the Day Card */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Lightbulb className="w-4 h-4" />
              <span>Food Hack of the Day</span>
            </div>
            <h4 className="font-bold text-slate-100 text-lg mt-2">Revive Wilting Celery & Carrots</h4>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              If your carrots, celery, or radishes have lost their crispiness and turned bendy, submerge them in a bowl of ice-cold water for 30 minutes! They will reabsorb water and become ultra-crisp again.
            </p>
          </div>

          <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Current Prevention Streak</span>
              <span className="font-extrabold text-amber-300">{streakDays} Days 🔥</span>
            </div>
            <button
              onClick={() => setActiveTab('badges')}
              className="w-full mt-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all text-center block"
            >
              View Achievement Badges
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
