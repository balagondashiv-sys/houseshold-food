import React, { useState } from 'react';
import { Utensils, Clock, Sparkles, CheckCircle2, ChevronRight, X, BookOpen, Flame } from 'lucide-react';
import { rescueRecipesData } from '../data/initialData';
import { getDaysUntilExpiry } from '../utils/helpers';

const RescueRecipes = ({ inventory = [] }) => {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');

  // Find expiring items in inventory to suggest matches
  const expiringItems = inventory.filter(i => getDaysUntilExpiry(i.expiryDate) <= 3);

  // Match recipes with expiring ingredients
  const recipes = rescueRecipesData.filter(recipe => {
    if (filterCategory === 'All') return true;
    return recipe.mainIngredientCategory === filterCategory;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Zero-Waste Recipe Engine</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">Rescue Chef Meals</h1>
          <p className="text-slate-400 text-xs md:text-sm mt-1">
            Salvage expiring ingredients and leftover scraps into delicious household meals before they spoil!
          </p>
        </div>
      </div>

      {/* Expiring Ingredients Matched Banner */}
      {expiringItems.length > 0 && (
        <div className="glass-panel p-5 rounded-3xl border border-amber-500/30 bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900 space-y-3">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>Matched Expiring Household Ingredients</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {expiringItems.map(item => (
              <span key={item.id} className="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-200 text-xs font-semibold flex items-center gap-1.5">
                <span>{item.imageEmoji || '🥦'}</span>
                <span>{item.name}</span>
                <span className="text-[10px] text-amber-400 font-bold">({getDaysUntilExpiry(item.expiryDate)}d left)</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Produce', 'Bakery', 'Leftovers'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              filterCategory === cat
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            {cat === 'All' ? 'All Recipes' : `${cat} Salvage`}
          </button>
        ))}
      </div>

      {/* Recipes Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recipes.map(recipe => (
          <div 
            key={recipe.id}
            className="glass-panel glass-panel-hover p-6 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-4xl p-3 rounded-2xl bg-slate-900 border border-slate-800">{recipe.imageEmoji}</span>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-400" />
                    <span>{recipe.timeMinutes} mins</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-semibold">
                    {recipe.difficulty}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-extrabold text-lg text-slate-100 group-hover:text-amber-300 transition-colors">{recipe.title}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{recipe.description}</p>
              </div>

              {/* Compatible Ingredients */}
              <div className="pt-2">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">Key Rescue Ingredients:</span>
                <div className="flex flex-wrap gap-1.5">
                  {recipe.matchingIngredients.map((ing, i) => (
                    <span key={i} className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedRecipe(recipe)}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-all group-hover:border-amber-500/40"
            >
              <span>View Cooking Instructions</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{selectedRecipe.imageEmoji}</span>
                <div>
                  <h2 className="text-xl font-extrabold text-white">{selectedRecipe.title}</h2>
                  <p className="text-xs text-amber-400 font-semibold">{selectedRecipe.timeMinutes} Mins • {selectedRecipe.difficulty} Difficulty</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedRecipe(null)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div>
                <h4 className="font-bold text-slate-100 uppercase text-[11px] tracking-wider mb-2">Step-by-Step Cooking Steps:</h4>
                <ol className="space-y-2.5">
                  {selectedRecipe.instructions.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                      <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-bold flex items-center justify-center shrink-0 text-[11px]">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {selectedRecipe.proTip && (
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                  <div>
                    <strong className="block text-[11px] font-extrabold uppercase">Chef Zero-Waste Pro Tip:</strong>
                    <p className="mt-0.5">{selectedRecipe.proTip}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedRecipe(null)}
                className="px-5 py-2 rounded-xl bg-slate-800 text-slate-200 font-bold text-xs hover:bg-slate-700"
              >
                Close Recipe
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default RescueRecipes;
