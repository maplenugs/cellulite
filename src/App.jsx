import React, { useState, useEffect } from 'react';
import { galvestonLexicon } from './data.js';

const DAILY_LIMITS = { p: 3.5, f: 9, c: 2 };

export default function MealAssembler() {
  const [activeCategory, setActiveCategory] = useState('proteins');
  const [stagedMeal, setStagedMeal] = useState([]);
  const [consumed, setConsumed] = useState({ p: 0, f: 0, c: 0 });

  useEffect(() => {
    const saved = localStorage.getItem('galveston_daily_log');
    if (saved) setConsumed(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('galveston_daily_log', JSON.stringify(consumed));
  }, [consumed]);

  const m3Colors = {
    primaryContainer: 'bg-emerald-200 text-emerald-950',
    surface: 'bg-[#F2F7F4]', 
    surfaceVariant: 'bg-emerald-50',
    textPrimary: 'text-emerald-950',
    textSecondary: 'text-emerald-700'
  };

  const addToMeal = (item, category) => {
    setStagedMeal([...stagedMeal, { ...item, category }]);
  };

  const removeFromMeal = (index) => {
    setStagedMeal(stagedMeal.filter((_, i) => i !== index));
  };

  const getStagedBlocks = (macroChar) => {
    return stagedMeal.reduce((sum, item) => {
      if (item.category === 'meals') {
        return sum + (item[`${macroChar}Cost`] || 0);
      } else if (item.category.startsWith(macroChar)) {
        return sum + item.blockCost;
      }
      return sum;
    }, 0);
  };

  const logMeal = () => {
    setConsumed({
      p: consumed.p + getStagedBlocks('p'),
      f: consumed.f + getStagedBlocks('f'),
      c: consumed.c + getStagedBlocks('c')
    });
    setStagedMeal([]);
  };

  const resetDay = () => {
    if (window.confirm("Start a new day? This will reset your counters to zero.")) {
      setConsumed({ p: 0, f: 0, c: 0 });
    }
  };

  const handleShare = async () => {
    const remP = Math.max(0, DAILY_LIMITS.p - consumed.p);
    const remF = Math.max(0, DAILY_LIMITS.f - consumed.f);
    const remC = Math.max(0, DAILY_LIMITS.c - consumed.c);
    
    let text = `📊 Galveston Remaining Today:\nProtein: ${remP} blocks\nFats: ${remF} blocks\nCarbs: ${remC} blocks\n\n`;
    
    if (stagedMeal.length > 0) {
      text += `🍳 Thinking about making:\n${stagedMeal.map(i => `- ${i.name} (${i.amount} ${i.unit})`).join('\n')}`;
    }

    if (navigator.share) {
      try {
        await navigator.share({ title: 'Meal Blocks', text });
      } catch (err) {
        console.log('User canceled share');
      }
    } else {
      navigator.clipboard.writeText(text);
      alert('Copied to clipboard!');
    }
  };

  const remainingP = Math.max(0, DAILY_LIMITS.p - consumed.p - getStagedBlocks('p'));
  const remainingF = Math.max(0, DAILY_LIMITS.f - consumed.f - getStagedBlocks('f'));
  const remainingC = Math.max(0, DAILY_LIMITS.c - consumed.c - getStagedBlocks('c'));

  return (
    <div className={`min-h-screen ${m3Colors.surface} pb-32 font-sans relative`}>
      
      <div className={`sticky top-0 z-50 px-4 pt-4 pb-2 ${m3Colors.surface}/90 backdrop-blur-md`}>
        <div className="bg-emerald-950 text-emerald-50 rounded-[32px] p-6 shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-black text-xl tracking-tight text-white">Remaining Today</h2>
            <button onClick={resetDay} className="text-xs font-bold text-emerald-300 hover:text-white uppercase tracking-wider transition-colors">Reset Day</button>
          </div>
          
          <div className="flex justify-between items-end gap-2">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">Protein</span>
              <span className="text-4xl font-black text-teal-300">{remainingP}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">Fat</span>
              <span className="text-4xl font-black text-lime-300">{remainingF}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">Carb</span>
              <span className="text-4xl font-black text-emerald-300">{remainingC}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-6">
        <div className={`${m3Colors.surfaceVariant} rounded-[32px] p-6 my-6 shadow-sm border border-emerald-100`}>
          <div className="flex flex-col gap-1 mb-6">
            <h2 className={`text-2xl font-black ${m3Colors.textPrimary} tracking-tight`}>Current Meal</h2>
            {stagedMeal.length > 0 && (
              <span className="text-lg font-black text-emerald-800 tracking-tight">
                Subtotal: {getStagedBlocks('p')} Protein | {getStagedBlocks('f')} Fat | {getStagedBlocks('c')} Carbs
              </span>
            )}
          </div>

          {stagedMeal.length === 0 ? (
            <p className="text-emerald-600/60 font-medium py-4 text-center border-2 border-dashed border-emerald-200 rounded-[24px]">
              Tap ingredients below to stage a meal.
            </p>
          ) : (
            <div className="space-y-4">
              <ul className="space-y-3">
                {stagedMeal.map((item, idx) => (
                  <li key={idx} className="flex justify-between items-center bg-white p-4 rounded-[24px] shadow-sm border border-emerald-50">
                    <div>
                      <p className={`font-bold ${m3Colors.textPrimary}`}>{item.name}</p>
                      <p className={`text-sm ${m3Colors.textSecondary} font-medium`}>{item.amount} {item.unit} • {item.blockCost} {item.category === 'free' ? 'Cost' : 'Block'}</p>
                    </div>
                    <button 
                      onClick={() => removeFromMeal(idx)}
                      className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 font-bold hover:bg-emerald-100 flex items-center justify-center transition-colors"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={logMeal}
                className="w-full mt-4 py-4 rounded-[24px] bg-emerald-600 text-white font-black text-lg shadow-md hover:bg-emerald-700 active:scale-[0.98] transition-all"
              >
                Eat & Deduct Blocks
              </button>
            </div>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 hide-scrollbar">
          {['proteins', 'fats', 'carbs', 'free', 'meals'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-full font-bold text-sm capitalize whitespace-nowrap transition-colors ${
                activeCategory === cat 
                  ? m3Colors.primaryContainer 
                  : 'bg-white border-2 border-emerald-100 text-emerald-700 hover:border-emerald-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
          {galvestonLexicon[activeCategory].map(item => (
            <button
              key={item.id}
              onClick={() => addToMeal(item, activeCategory)}
              className="flex flex-col text-left p-5 rounded-[28px] bg-white border border-emerald-100 hover:border-emerald-400 hover:shadow-md transition-all active:bg-emerald-50"
            >
              <span className={`font-bold text-lg ${m3Colors.textPrimary} mb-1`}>{item.name}</span>
              <span className={`${m3Colors.textSecondary} font-medium`}>
                {item.amount} {item.unit} {item.blockCost !== 'Composite' && item.blockCost > 0 ? `= ${item.blockCost} Block` : ''}
              </span>
              {item.notes && <span className="text-xs text-emerald-600/70 mt-1">{item.notes}</span>}
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={handleShare}
        className="fixed bottom-6 right-6 h-16 w-16 rounded-[24px] bg-emerald-700 text-white shadow-xl hover:scale-105 hover:bg-emerald-800 active:scale-95 transition-all flex items-center justify-center"
        aria-label="Share current status"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
      </button>
    </div>
  );
}
