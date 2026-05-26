import React from 'react';

export default function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-start relative overflow-y-auto overflow-x-hidden font-sans">
      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-emerald-900/20 rounded-full blur-[150px]"></div>
        <div className="absolute top-[40%] right-[-10%] w-[50%] h-[50%] bg-rose-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        {/* Navigation */}
        <nav className="w-full flex items-center justify-between p-6 md:p-8">
            <div className="flex items-center gap-2 text-xl md:text-2xl font-black tracking-tighter">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center">G</div>
                <span>GAMEBAZZ</span>
            </div>
            <button 
              onClick={onStart}
              className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-bold transition-all border border-white/10 uppercase tracking-widest"
            >
              Play Now
            </button>
        </nav>

        {/* Hero Section */}
        <div className="flex flex-col items-center text-center gap-8 mt-16 md:mt-32 px-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Season 1 is Live
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase text-white leading-none max-w-4xl drop-shadow-2xl">
             Welcome to<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-600">Gamebazz</span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-400 max-w-2xl mx-auto font-medium">
            The ultimate high-stakes multiplayer roulette experience. Join the tables, risk the Pollars, and climb the global leaderboards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button 
              onClick={onStart}
              className="px-12 py-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-full text-lg md:text-xl transition-all shadow-[0_10px_30px_rgba(16,185,129,0.3)] hover:scale-105 active:scale-95 uppercase tracking-widest"
            >
              Enter the Casino
            </button>
          </div>
        </div>
        
        {/* Features Section */}
        <div className="w-full mt-32 md:mt-48 px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl flex flex-col items-start hover:bg-white/10 transition-colors">
                <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 flex items-center justify-center rounded-2xl font-black text-2xl mb-6 border border-emerald-500/30">
                    🌍
                </div>
                <h3 className="font-bold text-2xl tracking-tight mb-4">Live Multiplayer</h3>
                <p className="text-slate-400 leading-relaxed text-sm">Experience the thrill of real-time roulette with players globally. Chat, bet, and celebrate wins together in synced live rooms.</p>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl flex flex-col items-start hover:bg-white/10 transition-colors">
                <div className="w-14 h-14 bg-rose-500/20 text-rose-400 flex items-center justify-center rounded-2xl font-black text-2xl mb-6 border border-rose-500/30">
                    🔥
                </div>
                <h3 className="font-bold text-2xl tracking-tight mb-4">Risk It All</h3>
                <p className="text-slate-400 leading-relaxed text-sm">Place strategic bets across numbers, colors, and blocks. No real money required, making it purely about fun and eternal bragging rights.</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl flex flex-col items-start md:col-span-2 lg:col-span-1 hover:bg-white/10 transition-colors">
                <div className="w-14 h-14 bg-blue-500/20 text-blue-400 flex items-center justify-center rounded-2xl font-black text-2xl mb-6 border border-blue-500/30">
                    ✨
                </div>
                <h3 className="font-bold text-2xl tracking-tight mb-4">Zero to Hero</h3>
                <p className="text-slate-400 leading-relaxed text-sm">Hit zero balance? Rebirth into the game with fresh Pollars, build up your stats, and keep aiming for the top spots on the leaderboard.</p>
            </div>
        </div>

        {/* Global Leaderboard Tease */}
        <div className="w-full max-w-5xl mx-auto rounded-3xl bg-slate-900 border border-white/10 overflow-hidden mb-32">
           <div className="p-8 md:p-12 flex flex-col items-center text-center">
             <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">Do You Have<br />What It Takes?</h2>
             <p className="text-slate-400 max-w-xl mx-auto mb-10">We track the most victorious players. Your total pollars, your rebirths, and your win-rate define your legacy in Gamebazz.</p>
             <button 
                  onClick={onStart}
                  className="px-10 py-4 bg-white hover:bg-gray-200 text-slate-950 font-black rounded-full text-lg transition-all uppercase tracking-widest shadow-xl"
                >
                  Create Your Identity
              </button>
           </div>
        </div>
        
        {/* Footer */}
        <footer className="w-full py-12 border-t border-white/10 mt-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-2 text-xl font-black tracking-tighter text-white/40">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs text-slate-950">G</div>
                <span>GAMEBAZZ</span>
           </div>
           <p className="text-xs font-bold text-white/30 tracking-widest uppercase text-center md:text-left">
             © 2026 Gamebazz. No real money gambling. Just for fun.
           </p>
        </footer>
      </div>
    </div>
  );
}
