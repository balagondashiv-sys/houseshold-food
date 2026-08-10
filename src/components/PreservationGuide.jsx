import React, { useState } from 'react';
import { BookOpen, Refrigerator, ShieldCheck, Thermometer, Info, Sparkles, AlertTriangle } from 'lucide-react';
import { storageTipsData } from '../data/initialData';

const PreservationGuide = () => {
  const [selectedZone, setSelectedZone] = useState('crisper');

  const fridgeZones = [
    {
      id: 'top',
      title: 'Top Shelves (Consistent Cold)',
      temp: '37°F - 39°F (3°C - 4°C)',
      recommended: ['Ready-to-eat meals', 'Hummus & Dips', 'Drinks', 'Hard Cheeses'],
      avoid: ['Raw Meats', 'Leafy herbs'],
      desc: 'Least temperature fluctuation. Store foods that require no cooking or leftovers.'
    },
    {
      id: 'middle',
      title: 'Middle Shelves (Optimal Chilling)',
      temp: '36°F - 38°F (2°C - 3°C)',
      recommended: ['Milk & Cream', 'Eggs', 'Yogurt', 'Packaged Deli'],
      avoid: ['Tropical Fruits (Bananas, Whole Tomatoes)'],
      desc: 'Great for dairy products and eggs in their original carton to maintain fresh flavor.'
    },
    {
      id: 'bottom',
      title: 'Bottom Shelf (Coldest Zone)',
      temp: '34°F - 36°F (1°C - 2°C)',
      recommended: ['Raw Poultry & Chicken', 'Raw Beef & Pork', 'Fresh Fish'],
      avoid: ['Cold-sensitive Produce (Cucumber, Lettuce)'],
      desc: 'Crucial for food safety! Coldest spot prevents bacteria growth and stops raw meat juices from dripping onto cooked food below.'
    },
    {
      id: 'crisper',
      title: 'Crisper Drawers (Humidity Controlled)',
      temp: '38°F - 40°F (3°C - 4°C)',
      recommended: ['High Humidity: Greens, Herbs, Broccoli', 'Low Humidity: Apples, Melons, Pears'],
      avoid: ['Bread', 'Potatoes & Onions'],
      desc: 'Controls moisture levels. High humidity prevents greens from wilting; low humidity lets gas escape to prevent rotting.'
    },
    {
      id: 'door',
      title: 'Fridge Door Racks (Warmest Zone)',
      temp: '39°F - 42°F (4°C - 6°C)',
      recommended: ['Condiments & Ketchup', 'Salad Dressings', 'Juices', 'Pickles'],
      avoid: ['Fresh Milk', 'Eggs', 'Fresh Meats'],
      desc: 'Exposed to room air whenever door opens. Only place items with high preservatives like sauces and jam.'
    }
  ];

  const currentZone = fridgeZones.find(z => z.id === selectedZone) || fridgeZones[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Food Storage Knowledge Base</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-white">Food Preservation & Storage Guide</h1>
        <p className="text-slate-400 text-xs md:text-sm mt-1">
          Master fridge temperature zones and double the fresh shelf life of your ingredients.
        </p>
      </div>

      {/* Interactive Fridge Temperature Map */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Refrigerator className="w-5 h-5 text-cyan-400" />
            <h2 className="font-extrabold text-lg text-slate-100">Interactive Fridge Zone Map</h2>
          </div>
          <span className="text-xs text-slate-400">Click a zone to view optimal storage rules</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Visual Fridge Graphic Controls */}
          <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            {fridgeZones.map(zone => (
              <button
                key={zone.id}
                onClick={() => setSelectedZone(zone.id)}
                className={`w-full text-left p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${
                  selectedZone === zone.id
                    ? 'bg-gradient-to-r from-cyan-500/20 to-teal-500/20 border-cyan-400 text-cyan-300 shadow-md'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{zone.title}</span>
                <Thermometer className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            ))}
          </div>

          {/* Zone Detail Display */}
          <div className="lg:col-span-7 bg-slate-900/90 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-extrabold text-slate-100 text-base">{currentZone.title}</h3>
                <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-semibold border border-cyan-500/20">
                  {currentZone.temp}
                </span>
              </div>

              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                {currentZone.desc}
              </p>

              <div className="mt-4 space-y-3">
                <div>
                  <h4 className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider mb-1">✅ Ideal Items to Store Here:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {currentZone.recommended.map((item, idx) => (
                      <li key={idx} className="text-xs text-slate-200 bg-slate-950/60 px-2.5 py-1 rounded-lg border border-slate-800">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[11px] font-bold text-red-400 uppercase tracking-wider mb-1">⚠️ Foods to Avoid Here:</h4>
                  <ul className="flex flex-wrap gap-1.5">
                    {currentZone.avoid.map((item, idx) => (
                      <li key={idx} className="text-xs text-red-300 bg-red-500/10 px-2.5 py-1 rounded-lg border border-red-500/20">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Storage Cheat Sheet Cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-100">Household Preservation Hacks</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {storageTipsData.map((tip, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl p-2 rounded-xl bg-slate-900 border border-slate-800">{tip.emoji}</span>
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-400 tracking-wider">{tip.category}</span>
                  <h3 className="font-bold text-sm text-slate-100">{tip.title}</h3>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed bg-slate-950/40 p-3 rounded-xl border border-slate-800/40">
                {tip.tip}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default PreservationGuide;
