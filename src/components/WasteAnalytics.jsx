import React, { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  Trash2, 
  Search, 
  DollarSign, 
  Leaf, 
  TrendingDown, 
  PieChart as PieIcon, 
  Filter,
  AlertCircle,
  PlusCircle
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Doughnut, Pie } from 'react-chartjs-2';
import { formatCurrency, exportToCSV } from '../utils/helpers';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const WasteAnalytics = ({ wasteLogs = [], onDeleteLog, onOpenLogWaste }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Aggregations
  const totalCost = wasteLogs.reduce((acc, log) => acc + (parseFloat(log.cost) || 0), 0);
  const totalWeight = wasteLogs.reduce((acc, log) => acc + (parseFloat(log.weightKg) || 0), 0);
  const totalCO2 = wasteLogs.reduce((acc, log) => acc + (parseFloat(log.co2ImpactKg) || 0), 0);

  // Category Breakdown Data
  const categories = ['Produce', 'Dairy', 'Meat', 'Bakery', 'Leftovers', 'Pantry'];
  const categoryCosts = categories.map(cat => {
    return wasteLogs
      .filter(log => log.category === cat)
      .reduce((sum, log) => sum + (parseFloat(log.cost) || 0), 0);
  });

  const categoryDoughnutData = {
    labels: categories,
    datasets: [
      {
        label: 'Wasted Cost ($)',
        data: categoryCosts,
        backgroundColor: [
          '#10b981', // Produce - Emerald
          '#3b82f6', // Dairy - Blue
          '#ef4444', // Meat - Red
          '#f59e0b', // Bakery - Amber
          '#8b5cf6', // Leftovers - Purple
          '#64748b'  // Pantry - Slate
        ],
        borderWidth: 1,
        borderColor: '#0f172a'
      }
    ]
  };

  // Waste Causes Data
  const reasons = ['Expired', 'Spoiled/Molded', 'Stale/Hard', 'Cooked Too Much', 'Improper Storage', 'Plate Waste'];
  const reasonCounts = reasons.map(r => wasteLogs.filter(log => log.reason === r).length);

  const reasonsChartData = {
    labels: reasons,
    datasets: [
      {
        label: 'Incidents Count',
        data: reasonCounts,
        backgroundColor: [
          'rgba(239, 68, 68, 0.7)',
          'rgba(245, 158, 11, 0.7)',
          'rgba(16, 185, 129, 0.7)',
          'rgba(59, 130, 246, 0.7)',
          'rgba(139, 92, 246, 0.7)',
          'rgba(236, 72, 153, 0.7)'
        ],
        borderColor: '#0f172a',
        borderWidth: 1
      }
    ]
  };

  // Trend Bar Data (Mock weekly distribution)
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const trendWeights = [0.4, 0.2, 0.8, 0.3, 0.5, 0.9, 0.3];
  
  const trendChartData = {
    labels: daysOfWeek,
    datasets: [
      {
        label: 'Waste Weight (kg)',
        data: trendWeights,
        backgroundColor: 'rgba(16, 185, 129, 0.6)',
        borderRadius: 8
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#94a3b8', font: { family: 'Plus Jakarta Sans', size: 11 } }
      }
    },
    scales: {
      x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }
    }
  };

  // Filtered Table Logs
  const filteredLogs = wasteLogs.filter(log => {
    const matchesSearch = log.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (log.notes && log.notes.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || log.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">Food Waste Analytics & Reports</h1>
          <p className="text-slate-400 text-xs md:text-sm mt-1">
            Visual insights on financial losses, carbon emissions, and root causes of household waste.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => exportToCSV(wasteLogs, 'household_food_waste_report.csv')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-all"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export Report (CSV)</span>
          </button>

          <button
            onClick={onOpenLogWaste}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-500/20 hover:scale-[1.02] transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Log Waste</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Financial Loss</span>
          <div className="text-2xl font-extrabold text-red-400 mt-2">{formatCurrency(totalCost)}</div>
          <p className="text-xs text-slate-400 mt-1">Across all logged waste entries</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Wasted Weight</span>
          <div className="text-2xl font-extrabold text-slate-100 mt-2">{totalWeight.toFixed(2)} <span className="text-sm text-slate-400">kg</span></div>
          <p className="text-xs text-slate-400 mt-1">Organic household waste weight</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Carbon Footprint Impact</span>
          <div className="text-2xl font-extrabold text-teal-300 mt-2">{totalCO2.toFixed(2)} <span className="text-sm text-slate-400">kg CO₂e</span></div>
          <p className="text-xs text-slate-400 mt-1">Methane & carbon equivalent</p>
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Category Cost Distribution */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-emerald-400" />
              <span>Waste Cost by Category</span>
            </h3>
            <span className="text-xs text-slate-400">Financial distribution</span>
          </div>

          <div className="h-64 relative flex items-center justify-center">
            <Doughnut data={categoryDoughnutData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#cbd5e1', font: { size: 11 } } } } }} />
          </div>
        </div>

        {/* Chart 2: Primary Reasons Breakdown */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-amber-400" />
              <span>Primary Causes of Waste</span>
            </h3>
            <span className="text-xs text-slate-400">Incident count</span>
          </div>

          <div className="h-64 relative">
            <Bar data={reasonsChartData} options={chartOptions} />
          </div>
        </div>

      </div>

      {/* Waste History Table Section */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-base text-slate-100">Waste Log History</h3>
            <p className="text-xs text-slate-400">Detailed records of discarded household items</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative w-full sm:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search waste logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none"
            >
              <option value="All">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* Table */}
        {filteredLogs.length === 0 ? (
          <div className="py-8 text-center bg-slate-900/40 rounded-2xl border border-dashed border-slate-800">
            <p className="text-xs text-slate-400">No waste logs match your search filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/80 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Item Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Reason</th>
                  <th className="py-3 px-4">Weight</th>
                  <th className="py-3 px-4">Cost</th>
                  <th className="py-3 px-4">CO₂ Impact</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-900/50 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-100">{log.itemName}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-semibold">
                        {log.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-red-300 font-medium">{log.reason}</td>
                    <td className="py-3 px-4">{log.weightKg} kg</td>
                    <td className="py-3 px-4 font-semibold text-slate-200">{formatCurrency(log.cost)}</td>
                    <td className="py-3 px-4 text-teal-300">{log.co2ImpactKg} kg</td>
                    <td className="py-3 px-4 text-slate-400">{log.date}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onDeleteLog(log.id)}
                        className="text-slate-500 hover:text-red-400 p-1"
                        title="Delete log"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
};

export default WasteAnalytics;
