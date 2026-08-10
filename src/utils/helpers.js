import confetti from 'canvas-confetti';
import { categoryCO2Factors } from '../data/initialData';

// LocalStorage helpers
export const getStoredData = (key, fallbackValue) => {
  try {
    const item = localStorage.getItem(`nourishpulse_${key}`);
    return item ? JSON.parse(item) : fallbackValue;
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error);
    return fallbackValue;
  }
};

export const setStoredData = (key, value) => {
  try {
    localStorage.setItem(`nourishpulse_${key}`, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
};

// Date & Expiry Utilities
export const getDaysUntilExpiry = (expiryDateStr) => {
  if (!expiryDateStr) return 999;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(expiryDateStr);
  exp.setHours(0, 0, 0, 0);
  
  const diffTime = exp - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const getUrgencyStatus = (expiryDateStr) => {
  const days = getDaysUntilExpiry(expiryDateStr);
  if (days < 0) {
    return { label: 'Expired', badgeClass: 'bg-red-500/20 text-red-400 border-red-500/30 animate-urgent-pulse', days };
  } else if (days === 0) {
    return { label: 'Expires Today!', badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-urgent-pulse', days };
  } else if (days <= 2) {
    return { label: `Expires in ${days} ${days === 1 ? 'day' : 'days'}`, badgeClass: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30', days };
  } else if (days <= 5) {
    return { label: `Expires in ${days} days`, badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20', days };
  } else {
    return { label: `Fresh (${days}d left)`, badgeClass: 'bg-slate-700/50 text-slate-300 border-slate-600/30', days };
  }
};

// CO2 Impact Calculator
export const calculateCO2Impact = (category, weightKg) => {
  const factor = categoryCO2Factors[category] || 2.5;
  const val = (parseFloat(weightKg) || 0) * factor;
  return parseFloat(val.toFixed(2));
};

// Eco Score Index (0 - 100)
export const calculateEcoScore = (inventory, wasteLogs, streakDays = 5) => {
  if (!inventory || !wasteLogs) return 85;
  
  const totalWasteKg = wasteLogs.reduce((acc, log) => acc + (parseFloat(log.weightKg) || 0), 0);
  const expiredInventoryCount = inventory.filter(i => getDaysUntilExpiry(i.expiryDate) < 0).length;
  
  // Base score 90
  let score = 90;
  
  // Deduct points for excessive waste
  score -= Math.min(30, totalWasteKg * 4);
  
  // Deduct points for unhandled expired items currently in fridge
  score -= expiredInventoryCount * 5;
  
  // Bonus points for streak
  score += Math.min(15, streakDays * 2);
  
  return Math.max(10, Math.min(100, Math.round(score)));
};

// Currency Formatter
export const formatCurrency = (amount) => {
  const val = parseFloat(amount) || 0;
  return `$${val.toFixed(2)}`;
};

// CSV Export Utility
export const exportToCSV = (dataArray, filename = 'food_waste_report.csv') => {
  if (!dataArray || !dataArray.length) return;
  
  const headers = Object.keys(dataArray[0]).join(',');
  const rows = dataArray.map(row => 
    Object.values(row).map(val => `"${String(val).replace(/"/g, '""')}"`).join(',')
  );
  
  const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Confetti Effect
export const triggerConfetti = () => {
  try {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 }
    });
  } catch (e) {
    console.log('Confetti trigger skipped', e);
  }
};
