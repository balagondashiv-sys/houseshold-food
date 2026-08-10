import React from 'react';
import { 
  Sprout, 
  LayoutDashboard, 
  Refrigerator, 
  BarChart3, 
  UtensilsCrossed, 
  BookOpen, 
  Trophy,
  Flame,
  PlusCircle,
  Sparkles
} from 'lucide-react';

const Header = ({ 
  activeTab, 
  setActiveTab, 
  ecoScore, 
  streakDays, 
  expiringCount,
  onOpenAddItem,
  onOpenLogWaste 
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inventory', label: 'Fridge & Pantry', icon: Refrigerator, badge: expiringCount > 0 ? expiringCount : null },
    { id: 'analytics', label: 'Waste Analytics', icon: BarChart3 },
    { id: 'recipes', label: 'Rescue Chef', icon: UtensilsCrossed },
    { id: 'preservation', label: 'Storage Guide', icon: BookOpen },
    { id: 'badges', label: 'Eco Badges', icon: Trophy }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Tagline */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div 
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-green-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 bg-clip-text text-transparent">
                  NourishPulse
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Zero Waste
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Smart Household Food Waste Tracker</p>
            </div>
          </div>

          {/* Mobile Quick Action */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenAddItem}
              className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-semibold text-xs flex items-center gap-1 shadow-md shadow-emerald-900/30"
            >
              <PlusCircle className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800/80 overflow-x-auto w-full md:w-auto max-w-full no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive 
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 shadow-md shadow-emerald-900/30' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-slate-950 text-emerald-400' : 'bg-red-500 text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Status Indicators & Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          
          {/* Zero-Waste Streak */}
          <div 
            onClick={() => setActiveTab('badges')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold cursor-pointer hover:bg-amber-500/20 transition-all"
            title="Zero Waste Streak"
          >
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" />
            <span>{streakDays} Days Streak</span>
          </div>

          {/* Eco Score Badge */}
          <div 
            onClick={() => setActiveTab('analytics')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold cursor-pointer hover:bg-emerald-500/20 transition-all"
            title="Eco Rating Score"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Eco Score {ecoScore}/100</span>
          </div>

          {/* Primary Quick Add Item Button */}
          <button
            onClick={onOpenAddItem}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs hover:from-emerald-400 hover:to-teal-400 transition-all shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98]"
          >
            <PlusCircle className="w-4 h-4 stroke-[2.5]" />
            <span>Add Item</span>
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;
