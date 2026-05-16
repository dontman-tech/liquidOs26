import React, { useState } from 'react';
import { PlayerProvider, usePlayer } from './PlayerContext';
import { Sidebar } from './Sidebar';
import { ColumnBrowser } from './ColumnBrowser';
import { FluidQueue } from './FluidQueue';
import { PlayerControls } from './PlayerControls';
import { TrackFilters, ipcService } from './services/ipc';
import { Minus, Square, X, Search, Sparkles } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { dominantColor, activePlaylistName } = usePlayer();
  const [currentView, setCurrentView] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filters, setFilters] = useState<TrackFilters>({
    genre: 'All',
    artist: 'All',
    album: 'All',
    searchQuery: '',
    smartPlaylist: undefined
  });

  const handleFilterChange = (newFilters: TrackFilters) => {
    setFilters(newFilters);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setSearchQuery(q);
    setFilters(prev => ({ ...prev, searchQuery: q }));
  };

  return (
    <div 
      className="flex flex-col h-screen w-screen overflow-hidden text-slate-100 transition-colors duration-700 relative font-sans select-none"
      style={{
        backgroundColor: '#0a0a0c',
        backgroundImage: `radial-gradient(circle at 50% 20%, ${dominantColor.replace('rgb', 'rgba').replace(')', ', 0.35)')}, transparent 70%), radial-gradient(circle at 80% 80%, ${dominantColor.replace('rgb', 'rgba').replace(')', ', 0.2)')}, transparent 50%)`
      }}
    >
      {/* Liquid Glass Overlay Effect */}
      <div className="absolute inset-0 backdrop-blur-3xl pointer-events-none z-0" />

      {/* Custom Window Title Bar */}
      <div className="h-10 w-full flex items-center justify-between px-4 border-b border-white/10 backdrop-blur-md bg-black/20 flex-shrink-0 z-40 select-none">
        <div className="flex items-center space-x-3 text-xs text-slate-400 font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500/80 shadow-sm shadow-indigo-500/50" />
          <span className="tracking-wide text-slate-300 font-semibold">LiquidAudio PC</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300 font-mono">
            64-bit Audio Engine
          </span>
        </div>

        {/* Search Bar in Title Bar */}
        <div className="flex-1 max-w-md mx-8 relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search local library (Title, Artist, Album)..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-9 pr-4 py-1 rounded-full bg-white/10 hover:bg-white/15 focus:bg-white/20 border border-white/10 text-white text-xs focus:outline-none transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Window Control Buttons */}
        <div className="flex items-center space-x-1">
          <button 
            onClick={() => ipcService.windowControl('minimize')} 
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            title="Minimize"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => ipcService.windowControl('maximize')} 
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            title="Maximize"
          >
            <Square className="w-3 h-3" />
          </button>
          <button 
            onClick={() => ipcService.windowControl('close')} 
            className="w-8 h-8 rounded-lg hover:bg-rose-500/20 hover:text-rose-400 flex items-center justify-center text-slate-400 transition-colors"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Left Sidebar */}
        <Sidebar 
          currentView={currentView} 
          setCurrentView={setCurrentView} 
          onFilterChange={handleFilterChange} 
        />

        {/* Main View Area */}
        <main className="flex-1 flex flex-col overflow-hidden relative backdrop-blur-xl bg-white/5">
          {/* Active View Header Banner */}
          <div className="px-8 py-6 border-b border-white/10 bg-gradient-to-r from-white/5 to-transparent flex items-center justify-between flex-shrink-0">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-wide flex items-center gap-2.5">
                {activePlaylistName}
                {filters.smartPlaylist && <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />}
              </h2>
              <p className="text-xs text-slate-400 mt-1 font-medium">
                {filters.smartPlaylist 
                  ? 'Smart Discovery SQLite dynamic playlist generation' 
                  : currentView === 'columns' 
                    ? 'Classic iTunes-style Column Browser navigation' 
                    : currentView === 'queue' 
                      ? 'Fluid Queue & live playback management' 
                      : 'Browsing all local high-performance indexed tracks'}
              </p>
            </div>

            {/* Quick Stats / Filter Indicator */}
            {(filters.genre !== 'All' || filters.artist !== 'All' || filters.album !== 'All' || searchQuery) && (
              <div className="flex items-center space-x-2 text-xs bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
                <span className="text-slate-300 font-medium">Active Filters:</span>
                <span className="text-indigo-300 font-semibold">
                  {[filters.genre, filters.artist, filters.album].filter(f => f !== 'All').join(' • ') || (searchQuery ? `"${searchQuery}"` : '')}
                </span>
                <button 
                  onClick={() => setFilters({ genre: 'All', artist: 'All', album: 'All', searchQuery: '', smartPlaylist: filters.smartPlaylist })}
                  className="ml-2 text-[10px] text-slate-400 hover:text-white underline"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          {/* View Router */}
          <div className="flex-1 overflow-hidden relative">
            {currentView === 'queue' ? (
              <FluidQueue />
            ) : (
              <ColumnBrowser 
                filters={filters} 
                onFilterChange={handleFilterChange} 
                searchQuery={searchQuery} 
              />
            )}
          </div>
        </main>
      </div>

      {/* Bottom Playback Controls */}
      <PlayerControls 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <PlayerProvider>
      <MainLayout />
    </PlayerProvider>
  );
};

export default App;
