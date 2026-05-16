import React from 'react';
import { usePlayer } from './PlayerContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Trash2, Clock, ListMusic, Music, History } from 'lucide-react';

export const FluidQueue: React.FC = () => {
  const { currentTrack, queue, history, playTrack, removeFromQueue, clearQueue } = usePlayer();

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-10 text-slate-200 select-none bg-black/10 backdrop-blur-xl">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <ListMusic className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">Fluid Queue</h2>
            <p className="text-xs text-slate-400 font-medium">Smart Discovery & Dynamic Up-Next</p>
          </div>
        </div>

        {queue.length > 0 && (
          <button
            onClick={clearQueue}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold tracking-wide transition-all border border-white/10"
          >
            <Trash2 className="w-4 h-4 text-slate-400" />
            <span>Clear Queue</span>
          </button>
        )}
      </div>

      {/* Now Playing Section */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 px-1">Now Playing</h3>
        {currentTrack ? (
          <div className="flex items-center justify-between p-4 rounded-2xl bg-white/10 border border-white/10 shadow-xl backdrop-blur-md">
            <div className="flex items-center space-x-4 overflow-hidden">
              <div className="w-14 h-14 rounded-xl bg-white/10 flex-shrink-0 overflow-hidden relative shadow">
                {currentTrack.coverArt ? (
                  <img src={currentTrack.coverArt} alt={currentTrack.title} className="w-full h-full object-cover" />
                ) : (
                  <Music className="w-6 h-6 text-slate-400 m-4" />
                )}
              </div>
              <div className="truncate">
                <div className="text-white font-bold text-base truncate">{currentTrack.title}</div>
                <div className="text-xs text-slate-400 truncate mt-0.5">{currentTrack.artist} • {currentTrack.album}</div>
                <div className="text-[10px] text-indigo-400 font-mono mt-1 font-semibold">ACTIVE LOCAL TRACK</div>
              </div>
            </div>
            <span className="font-mono text-xs text-slate-400 pr-2">{formatDuration(currentTrack.duration)}</span>
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5 text-center text-slate-500 text-sm">
            No track currently playing. Select music from the library or Column Browser.
          </div>
        )}
      </div>

      {/* Up Next in Queue */}
      <div>
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Up Next ({queue.length})</h3>
          <span className="text-[10px] text-slate-500 font-mono">Framer Motion Animated</span>
        </div>

        {queue.length === 0 ? (
          <div className="p-12 rounded-2xl bg-white/5 border border-white/5 text-center text-slate-500 text-sm flex flex-col items-center space-y-3">
            <ListMusic className="w-10 h-10 text-slate-600 stroke-[1.5]" />
            <p>Queue is empty. Add tracks or enable Smart Discovery Daily Mixes.</p>
          </div>
        ) : (
          <div className="space-y-2">
            <AnimatePresence initial={false}>
              {queue.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group"
                >
                  <div className="flex items-center space-x-4 overflow-hidden">
                    <span className="w-6 text-center text-xs font-mono text-slate-500 group-hover:hidden">
                      {index + 1}
                    </span>
                    <button 
                      onClick={() => playTrack(item.track)}
                      className="w-6 text-center hidden group-hover:flex items-center justify-center text-white"
                    >
                      <Play className="w-4 h-4 fill-current" />
                    </button>

                    <div className="w-10 h-10 rounded-lg bg-white/10 flex-shrink-0 overflow-hidden relative">
                      {item.track.coverArt ? (
                        <img src={item.track.coverArt} alt={item.track.title} className="w-full h-full object-cover" />
                      ) : (
                        <Music className="w-4 h-4 text-slate-400 m-3" />
                      )}
                    </div>
                    <div className="truncate">
                      <div className="text-white font-semibold text-xs truncate">{item.track.title}</div>
                      <div className="text-[11px] text-slate-400 truncate mt-0.5">{item.track.artist}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="font-mono text-xs text-slate-400">{formatDuration(item.track.duration)}</span>
                    <button
                      onClick={() => removeFromQueue(index)}
                      className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-rose-400 transition-colors"
                      title="Remove from Queue"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Play History */}
      {history.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4 px-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <History className="w-4 h-4 text-slate-400" />
            <span>Recently Played ({history.length})</span>
          </div>
          <div className="space-y-2 opacity-80">
            {history.slice(0, 10).map((track, index) => (
              <div
                key={track.id + index}
                onClick={() => playTrack(track)}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all cursor-pointer group"
              >
                <div className="flex items-center space-x-4 overflow-hidden">
                  <Clock className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 flex-shrink-0" />
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex-shrink-0 overflow-hidden relative">
                    {track.coverArt ? (
                      <img src={track.coverArt} alt={track.title} className="w-full h-full object-cover" />
                    ) : (
                      <Music className="w-3 h-3 text-slate-400 m-2.5" />
                    )}
                  </div>
                  <div className="truncate">
                    <div className="text-white font-medium text-xs truncate">{track.title}</div>
                    <div className="text-[11px] text-slate-400 truncate mt-0.5">{track.artist}</div>
                  </div>
                </div>

                <span className="font-mono text-xs text-slate-500">{formatDuration(track.duration)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
