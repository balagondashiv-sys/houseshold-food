import React from 'react';
import { Trophy, Flame, CheckCircle2, Circle, Sparkles, Award, Star } from 'lucide-react';
import { triggerConfetti } from '../utils/helpers';

const Gamification = ({ 
  badges = [], 
  challenges = [], 
  streakDays, 
  onToggleChallenge 
}) => {
  
  const handleChallengeClick = (id, currentStatus) => {
    onToggleChallenge(id);
    if (!currentStatus) {
      triggerConfetti();
    }
  };

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold mb-2">
          <Trophy className="w-3.5 h-3.5" />
          <span>Gamified Household Habits</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-white">Eco Achievements & Challenges</h1>
        <p className="text-slate-400 text-xs md:text-sm mt-1">
          Build zero-waste habits, earn badges, and complete household green challenges!
        </p>
      </div>

      {/* Streak Hero Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-950/20 via-slate-900 to-slate-900 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Flame className="w-9 h-9 fill-amber-400 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Active Household Streak</div>
            <div className="text-3xl font-extrabold text-white">{streakDays} Days Zero Food Waste 🔥</div>
            <p className="text-xs text-slate-400 mt-1">You are in top 5% of mindful households this month!</p>
          </div>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800 text-right">
          <span className="text-xs text-slate-400">Unlocked Badges</span>
          <div className="text-xl font-extrabold text-amber-300">{unlockedCount} / {badges.length}</div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span>Household Eco Badges</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div 
              key={badge.id}
              className={`p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                badge.unlocked
                  ? 'glass-panel border-amber-500/30 bg-gradient-to-b from-slate-900 to-amber-950/10'
                  : 'bg-slate-900/40 border-slate-800 opacity-60'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl p-2.5 rounded-2xl bg-slate-950 border border-slate-800">{badge.icon}</span>
                <div>
                  <h3 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                    <span>{badge.title}</span>
                    {badge.unlocked && <Sparkles className="w-3.5 h-3.5 text-amber-400" />}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{badge.description}</p>
                </div>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span>{badge.unlocked ? 'Unlocked!' : 'Progress'}</span>
                  <span>{badge.progress}%</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
                  <div 
                    className={`h-full rounded-full ${badge.unlocked ? 'bg-gradient-to-r from-amber-500 to-emerald-400' : 'bg-slate-700'}`}
                    style={{ width: `${badge.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Household Challenges */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <Star className="w-5 h-5 text-emerald-400" />
          <span>Active Weekly Household Challenges</span>
        </h2>

        <div className="space-y-3">
          {challenges.map((chal) => (
            <div 
              key={chal.id}
              onClick={() => handleChallengeClick(chal.id, chal.completed)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                chal.completed
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="shrink-0">
                  {chal.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-500" />
                  )}
                </div>
                <div>
                  <h3 className={`font-bold text-sm ${chal.completed ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                    {chal.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{chal.description}</p>
                </div>
              </div>

              <span className="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs font-extrabold text-amber-300 shrink-0">
                +{chal.rewardPoints} Pts
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Gamification;
