import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import InventoryTracker from './components/InventoryTracker';
import WasteAnalytics from './components/WasteAnalytics';
import RescueRecipes from './components/RescueRecipes';
import PreservationGuide from './components/PreservationGuide';
import Gamification from './components/Gamification';
import AddItemModal from './components/AddItemModal';
import WasteLogModal from './components/WasteLogModal';

import { 
  initialInventory, 
  initialWasteLogs, 
  initialBadges, 
  initialChallenges 
} from './data/initialData';

import { 
  getStoredData, 
  setStoredData, 
  calculateEcoScore, 
  triggerConfetti,
  getDaysUntilExpiry 
} from './utils/helpers';

export function App() {
  // Navigation tab state
  const [activeTab, setActiveTab] = useState('dashboard');

  // Core Data States with LocalStorage Persistence
  const [inventory, setInventory] = useState(() => getStoredData('inventory', initialInventory));
  const [wasteLogs, setWasteLogs] = useState(() => getStoredData('waste_logs', initialWasteLogs));
  const [badges, setBadges] = useState(() => getStoredData('badges', initialBadges));
  const [challenges, setChallenges] = useState(() => getStoredData('challenges', initialChallenges));
  const [streakDays, setStreakDays] = useState(() => getStoredData('streak', 5));

  // Modal States
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [isLogWasteOpen, setIsLogWasteOpen] = useState(false);
  const [selectedItemForWaste, setSelectedItemForWaste] = useState(null);

  // Sync with LocalStorage
  useEffect(() => { setStoredData('inventory', inventory); }, [inventory]);
  useEffect(() => { setStoredData('waste_logs', wasteLogs); }, [wasteLogs]);
  useEffect(() => { setStoredData('badges', badges); }, [badges]);
  useEffect(() => { setStoredData('challenges', challenges); }, [challenges]);
  useEffect(() => { setStoredData('streak', streakDays); }, [streakDays]);

  // Derived Values
  const ecoScore = calculateEcoScore(inventory, wasteLogs, streakDays);
  const expiringCount = inventory.filter(i => getDaysUntilExpiry(i.expiryDate) <= 2).length;

  // Handlers
  const handleAddItem = (newItem) => {
    setInventory(prev => [newItem, ...prev]);
  };

  const handleDeleteItem = (itemId) => {
    setInventory(prev => prev.filter(i => i.id !== itemId));
  };

  const handleMarkConsumed = (itemId) => {
    setInventory(prev => prev.filter(i => i.id !== itemId));
    triggerConfetti();
  };

  const handleOpenLogItemWaste = (item) => {
    setSelectedItemForWaste(item);
    setIsLogWasteOpen(true);
  };

  const handleLogWaste = (newLog) => {
    setWasteLogs(prev => [newLog, ...prev]);
    
    // If logged from existing inventory item, remove it
    if (selectedItemForWaste) {
      setInventory(prev => prev.filter(i => i.id !== selectedItemForWaste.id));
      setSelectedItemForWaste(null);
    }
  };

  const handleDeleteWasteLog = (logId) => {
    setWasteLogs(prev => prev.filter(l => l.id !== logId));
  };

  const handleToggleChallenge = (challengeId) => {
    setChallenges(prev => prev.map(c => 
      c.id === challengeId ? { ...c, completed: !c.completed } : c
    ));
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        ecoScore={ecoScore}
        streakDays={streakDays}
        expiringCount={expiringCount}
        onOpenAddItem={() => setIsAddItemOpen(true)}
        onOpenLogWaste={() => { setSelectedItemForWaste(null); setIsLogWasteOpen(true); }}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 md:py-8 space-y-8">
        
        {activeTab === 'dashboard' && (
          <Dashboard
            inventory={inventory}
            wasteLogs={wasteLogs}
            ecoScore={ecoScore}
            streakDays={streakDays}
            setActiveTab={setActiveTab}
            onOpenAddItem={() => setIsAddItemOpen(true)}
            onOpenLogWaste={() => { setSelectedItemForWaste(null); setIsLogWasteOpen(true); }}
            onMarkConsumed={handleMarkConsumed}
            onLogItemWaste={handleOpenLogItemWaste}
          />
        )}

        {activeTab === 'inventory' && (
          <InventoryTracker
            inventory={inventory}
            onMarkConsumed={handleMarkConsumed}
            onLogItemWaste={handleOpenLogItemWaste}
            onDeleteItem={handleDeleteItem}
            onOpenAddItem={() => setIsAddItemOpen(true)}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'analytics' && (
          <WasteAnalytics
            wasteLogs={wasteLogs}
            onDeleteLog={handleDeleteWasteLog}
            onOpenLogWaste={() => { setSelectedItemForWaste(null); setIsLogWasteOpen(true); }}
          />
        )}

        {activeTab === 'recipes' && (
          <RescueRecipes
            inventory={inventory}
          />
        )}

        {activeTab === 'preservation' && (
          <PreservationGuide />
        )}

        {activeTab === 'badges' && (
          <Gamification
            badges={badges}
            challenges={challenges}
            streakDays={streakDays}
            onToggleChallenge={handleToggleChallenge}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/60 py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 NourishPulse — Household Zero Waste Ecosystem. Built with React & Tailwind CSS.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <button onClick={() => setActiveTab('preservation')} className="hover:text-emerald-400">Preservation Tips</button>
            <button onClick={() => setActiveTab('analytics')} className="hover:text-emerald-400">Analytics</button>
            <button onClick={() => setActiveTab('recipes')} className="hover:text-emerald-400">Rescue Recipes</button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AddItemModal
        isOpen={isAddItemOpen}
        onClose={() => setIsAddItemOpen(false)}
        onAddItem={handleAddItem}
      />

      <WasteLogModal
        isOpen={isLogWasteOpen}
        onClose={() => { setIsLogWasteOpen(false); setSelectedItemForWaste(null); }}
        initialItem={selectedItemForWaste}
        onLogWaste={handleLogWaste}
      />

    </div>
  );
}

export default App;
