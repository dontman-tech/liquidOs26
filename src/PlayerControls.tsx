import React from 'react';
import { usePlayer } from './PlayerContext';
import { 
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, 
  Volume2, VolumeX, Heart, ListMusic, Sliders, Mic2, Sparkles
} from 'lucide-react';
import { ipcService } from './services/ipc';

interface PlayerControlsProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({ currentView, setCurrentView }) => {
  const {
    currentTrack, isPlaying, currentTime, duration, volume, crossfade,
    isShuffle, repeatMode, dominantColor, currentLyricLine,
    togglePlayPause, nextTrack, prevTrack, seek, setVolume, setCrossfade,
    toggleShuffle, toggleRepeat
  } = usePlayer();

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    seek(newTime);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
  };

  const handleCrossfadeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFade = parseInt(e.target.value, 10);
    setCrossfade(newFade);
  };

  const handleToggleFav = async () => {
    if (!currentTrack) return;
    try {
      await ipcService.toggleFavorite(currentTrack.id);
      currentTrack.isFavorite = currentTrack.isFavorite === 1 ? 0 : 1;
    } catch (e) {
      console.error(e);
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div 
      className="flex flex-col border-t border-white/10 backdrop-blur-2xl bg-black/40 select-none transition-all duration-500 relative z-30"
      style={{
        boxShadow: `0 -10px 40px -10px ${dominantColor.replace('rgb', 'rgba').replace(')', ', 0.15)')}`
      }}
    >
      {/* Synchronized Lyrics Bar under Album Art / Top of Controls */}
      <div className="w-full bg-white/5 border-b border-white/5 px-6 py-2 flex items-center justify-between text-xs backdrop-blur-md">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="w-6 h-6 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0 border border-indigo-500/30">
            <Mic2 className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          </div>
          <div className="flex items-center space-x-2 truncate">
            <span className="font-semibold text-indigo-300 uppercase tracking-wider text-[10px] bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
              Live Lyrics
            </span>
            <span className="text-white font-medium truncate text-xs italic drop-shadow">
              "{currentLyricLine}"
            </span>
          </div>
        </div>

        {/* Crossfade Indicator */}
        <div className="flex items-center space-x-2 text-[11px] text-slate-400 font-medium flex-shrink-0 bg-black/20 px-2.5 py-1 rounded-lg border border-white/5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Power Crossfade: <strong className="text-amber-300 font-mono">{crossfade}s</strong></span>
        </div>
      </div>

      {/* Main Playback Bar */}
      <div className="h-24 px-6 flex items-center justify-between gap-6">
        {/* 1. Now Playing / Album Art Info */}
        <div className="flex items-center space-x-4 w-1/4 min-w-[220px] overflow-hidden">
          <div className="w-14 h-14 rounded-xl bg-white/10 flex-shrink-0 overflow-hidden relative shadow-lg shadow-black/40 border border-white/10 flex items-center justify-center">
            {currentTrack?.coverArt ? (
              <img src={currentTrack.coverArt} alt={currentTrack.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center">
                <Sliders className="w-6 h-6 text-white" />
              </div>
            )}
          </div>

          <div className="truncate flex-1">
            <div className="text-white font-bold text-sm truncate tracking-wide hover:underline cursor-pointer">
              {currentTrack?.title || 'No Track Selected'}
            </div>
            <div className="text-xs text-slate-400 truncate mt-0.5 font-medium">
              {currentTrack?.artist || 'Select a track from the library'}
            </div>
            {currentTrack && (
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-slate-300 font-mono border border-white/10">
                  {currentTrack.codec || 'MP3'}
                </span>
                {currentTrack.lossless === 1 && (
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 font-mono border border-purple-500/30 font-semibold">
                    LOSSLESS 
                  </span>
                )}
              </div>
            )}
          </div>

          {currentTrack && (
            <button 
              onClick={handleToggleFav}
              className="p-2 rounded-xl hover:bg-white/10 text-slate-400 hover:text-pink-400 transition-colors flex-shrink-0"
            >
              <Heart className={`w-5 h-5 ${currentTrack.isFavorite === 1 ? 'text-pink-500 fill-pink-500' : ''}`} />
            </button>
          )}
        </div>

        {/* 2. Playback Controls & Seek Bar */}
        <div className="flex-1 max-w-2xl flex flex-col items-center space-y-2">
          <div className="flex items-center space-x-6">
            <button 
              onClick={toggleShuffle} 
              className={`p-2 rounded-xl transition-all ${isShuffle ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              title="Shuffle"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button 
              onClick={prevTrack} 
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-all active:scale-95"
              title="Previous Track"
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>

            <button 
              onClick={togglePlayPause} 
              className="w-11 h-11 rounded-2xl bg-white text-slate-950 hover:bg-slate-200 flex items-center justify-center transition-all duration-200 shadow-lg shadow-white/10 active:scale-95"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current text-slate-950" />
              ) : (
                <Play className="w-5 h-5 fill-current text-slate-950 ml-0.5" />
              )}
            </button>

            <button 
              onClick={nextTrack} 
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-all active:scale-95"
              title="Next Track"
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>

            <button 
              onClick={toggleRepeat} 
              className={`p-2 rounded-xl transition-all relative ${repeatMode !== 'off' ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
              title={`Repeat: ${repeatMode}`}
            >
              <Repeat className="w-4 h-4" />
              {repeatMode === 'track' && (
                <span className="absolute bottom-1 right-1 text-[8px] font-bold font-mono bg-indigo-500 text-white w-3 h-3 rounded-full flex items-center justify-center scale-75">
                  1
                </span>
              )}
            </button>
          </div>

          {/* Seek Bar */}
          <div className="w-full flex items-center space-x-3 text-xs text-slate-400 font-mono">
            <span className="w-10 text-right">{formatTime(currentTime)}</span>
            <div className="flex-1 relative flex items-center group py-1">
              <input 
                type="range" 
                min={0} 
                max={duration || 100} 
                value={currentTime || 0} 
                onChange={handleSeekChange}
                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-indigo-500 focus:outline-none group-hover:h-2 transition-all"
              />
              <div 
                className="absolute left-0 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full pointer-events-none group-hover:h-2 transition-all" 
                style={{ width: `${progressPercent}%` }} 
              />
            </div>
            <span className="w-10 text-left">{formatTime(duration)}</span>
          </div>
        </div>

        {/* 3. Volume & Crossfade Sliders */}
        <div className="flex items-center justify-end space-x-6 w-1/4 min-w-[240px]">
          {/* Fluid Queue Button */}
          <button 
            onClick={() => setCurrentView('queue')}
            className={`p-2.5 rounded-xl transition-all flex items-center space-x-2 ${currentView === 'queue' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'text-slate-400 hover:text-white hover:bg-white/10'}`}
            title="View Fluid Queue"
          >
            <ListMusic className="w-5 h-5" />
            <span className="text-xs font-semibold hidden xl:inline">Queue</span>
          </button>

          {/* Volume Control */}
          <div className="flex items-center space-x-2 w-32">
            <button onClick={() => setVolume(volume === 0 ? 0.85 : 0)} className="text-slate-400 hover:text-white transition-colors">
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <div className="flex-1 relative flex items-center group py-1">
              <input 
                type="range" 
                min={0} 
                max={1} 
                step={0.01} 
                value={volume} 
                onChange={handleVolumeChange}
                className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-white focus:outline-none group-hover:h-2 transition-all"
              />
              <div 
                className="absolute left-0 h-1.5 bg-white rounded-full pointer-events-none group-hover:h-2 transition-all" 
                style={{ width: `${volume * 100}%` }} 
              />
            </div>
          </div>

          {/* Power Crossfade Settings */}
          <div className="hidden lg:flex items-center space-x-2 w-28 bg-white/5 px-2.5 py-1.5 rounded-xl border border-white/10" title="Power Crossfade (seconds)">
            <Sliders className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <div className="flex-1 relative flex items-center group py-1">
              <input 
                type="range" 
                min={0} 
                max={10} 
                step={1} 
                value={crossfade} 
                onChange={handleCrossfadeChange}
                className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-amber-400 focus:outline-none"
                title={`Crossfade: ${crossfade}s`}
              />
            </div>
            <span className="text-[10px] font-mono text-amber-400 font-bold w-4 text-right">{crossfade}s</span>
          </div>
        </div>
      </div>
    </div>
  );
};
