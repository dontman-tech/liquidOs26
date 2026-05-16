import React, { useState } from 'react';
import { 
  Library, Columns, ListMusic, Sparkles, Clock, Flame, Heart, 
  Disc, FolderPlus, CheckCircle2, Loader2, Music
} from 'lucide-react';
import { usePlayer } from './PlayerContext';
import { ipcService } from './services/ipc';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  onFilterChange: (filters: any) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, onFilterChange }) => {
  const { setActivePlaylistName, refreshLibrary, allTracks } = usePlayer();
  const [isScanning, setIsScanning] = useState(false);
  const [scanStats, setScanStats] = useState<{ count?: number; folder?: string } | null>(null);

  const handleSelectFolder = async () => {
    setIsScanning(true);
    try {
      const res = await ipcService.selectLibraryFolder();
      if (!res.canceled) {
        setScanStats({ count: res.count, folder: res.folderPath });
        await refreshLibrary();
        setTimeout(() => setScanStats(null), 5000);
      }
    } catch (e) {
      console.error("Folder selection error:", e);
    } finally {
      setIsScanning(false);
    }
  };

  const navItems = [
    { name: 'All Tracks', icon: Library, view: 'all' },
    { name: 'Column Browser', icon: Columns, view: 'columns' },
    { name: 'Fluid Queue', icon: ListMusic, view: 'queue' },
  ];

  const smartPlaylists = [
    { name: 'Daily Mix', icon: Sparkles, desc: 'Smart Discovery' },
    { name: 'Recently Added', icon: Clock, desc: 'Newest local files' },
    { name: 'Top Played', icon: Flame, desc: 'Most listened' },
    { name: 'Favorites', icon: Heart, desc: 'Liked tracks' },
    { name: 'Audiophile Lossless', icon: Disc, desc: 'FLAC & VORBIS' },
  ];

  const handleNavClick = (view: string, playlistName?: string) => {
    setCurrentView(view);
    if (playlistName) {
      setActivePlaylistName(playlistName);
      onFilterChange({ smartPlaylist: playlistName, genre: 'All', artist: 'All', album: 'All', searchQuery: '' });
    } else {
      setActivePlaylistName(view === 'all' ? 'All Tracks' : view === 'columns' ? 'Column Browser' : 'Fluid Queue');
      onFilterChange({ smartPlaylist: undefined, genre: 'All', artist: 'All', album: 'All', searchQuery: '' });
    }
  };

  return (
    <aside className="w-64 flex flex-col h-full backdrop-blur-xl bg-white/5 border-r border-white/10 select-none z-10 text-slate-300">
      {/* App Branding */}
      <div className="p-6 flex items-center space-x-3 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <Music className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-white text-base tracking-wide flex items-center gap-1.5">
            LiquidOS <span className="text-xs px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">26</span>
          </h1>
          <p className="text-xs text-slate-400 font-medium">Desktop Power Audio</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8 custom-scrollbar">
        {/* Main Navigation */}
        <div>
          <div className="px-3 mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Library
          </div>
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-white/15 text-white shadow-sm border border-white/10' 
                      : 'text-slate-400 hover:bg-white/10 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Smart Discovery Playlists */}
        <div>
          <div className="px-3 mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase flex items-center justify-between">
            <span>Smart Discovery</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="space-y-1">
            {smartPlaylists.map((playlist) => {
              const Icon = playlist.icon;
              const isActive = currentView === 'smart_' + playlist.name;
              return (
                <button
                  key={playlist.name}
                  onClick={() => handleNavClick('smart_' + playlist.name, playlist.name)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-white/15 text-white shadow-sm border border-white/10' 
                      : 'text-slate-400 hover:bg-white/10 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-purple-400' : 'text-slate-400'}`} />
                    <span>{playlist.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-normal px-1.5 py-0.5 rounded bg-white/5 border border-white/5">
                    SQL
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Library Watcher & Scan Status */}
      <div className="p-4 border-t border-white/10 bg-black/20 backdrop-blur-md">
        {scanStats ? (
          <div className="mb-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center space-x-3 text-emerald-300">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <div className="text-xs">
              <p className="font-semibold">Library Indexed</p>
              <p className="text-emerald-400/80 font-mono">{scanStats.count} tracks ready</p>
            </div>
          </div>
        ) : null}

        <button
          onClick={handleSelectFolder}
          disabled={isScanning}
          className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 hover:from-indigo-500/30 hover:to-purple-500/30 border border-indigo-500/30 text-white text-xs font-semibold tracking-wide transition-all duration-200 shadow-md shadow-indigo-500/10 active:scale-[0.98]"
        >
          {isScanning ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
              <span>Scanning Folder...</span>
            </>
          ) : (
            <>
              <FolderPlus className="w-4 h-4 text-indigo-400" />
              <span>Scan Library Folder</span>
            </>
          )}
        </button>

        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 px-1 font-medium">
          <span>SQLite Indexer</span>
          <span className="font-mono text-indigo-300">{allTracks.length} / 50k+</span>
        </div>
      </div>
    </aside>
  );
};
