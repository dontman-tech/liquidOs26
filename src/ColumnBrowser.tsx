import React, { useState, useEffect } from 'react';
import { Track, ipcService } from './services/ipc';
import { usePlayer } from './PlayerContext';
import { 
  Play, Pause, Heart, Edit3, Plus, 
  Check, X, Music, Tag
} from 'lucide-react';

interface ColumnBrowserProps {
  filters: any;
  onFilterChange: (filters: any) => void;
  searchQuery: string;
}

export const ColumnBrowser: React.FC<ColumnBrowserProps> = ({ filters, onFilterChange, searchQuery }) => {
  const { currentTrack, isPlaying, playTrack, togglePlayPause, playNext, allTracks } = usePlayer();
  
  const [genres, setGenres] = useState<string[]>(['All']);
  const [artists, setArtists] = useState<string[]>(['All']);
  const [albums, setAlbums] = useState<string[]>(['All']);
  const [filteredTracks, setFilteredTracks] = useState<Track[]>([]);

  // ID3 Tag Editing Modal State
  const [editingTrack, setEditingTrack] = useState<Track | null>(null);
  const [editForm, setEditForm] = useState({ title: '', artist: '', album: '', genre: '', year: 2026 });
  const [isSaving, setIsSaving] = useState(false);

  // Load Columns & Tracks
  useEffect(() => {
    const loadData = async () => {
      const g = await ipcService.getDistinctColumn('genre');
      const a = await ipcService.getDistinctColumn('artist');
      const alb = await ipcService.getDistinctColumn('album');
      setGenres(g);
      setArtists(a);
      setAlbums(alb);

      const tracks = await ipcService.getTracks({
        genre: filters.genre,
        artist: filters.artist,
        album: filters.album,
        searchQuery: searchQuery,
        smartPlaylist: filters.smartPlaylist
      });
      setFilteredTracks(tracks);
    };
    loadData();
  }, [filters, searchQuery, allTracks]);

  const handleSelectGenre = (genre: string) => {
    onFilterChange({ ...filters, genre, artist: 'All', album: 'All' });
  };

  const handleSelectArtist = (artist: string) => {
    onFilterChange({ ...filters, artist, album: 'All' });
  };

  const handleSelectAlbum = (album: string) => {
    onFilterChange({ ...filters, album });
  };

  const startEditing = (track: Track, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingTrack(track);
    setEditForm({
      title: track.title,
      artist: track.artist,
      album: track.album,
      genre: track.genre,
      year: track.year || 2026
    });
  };

  const saveID3Tags = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTrack) return;
    setIsSaving(true);
    try {
      const res = await ipcService.updateMetadata(editingTrack.id, editForm);
      if (res.success && res.track) {
        // Update local list
        setFilteredTracks(prev => prev.map(t => t.id === editingTrack.id ? res.track! : t));
      }
      setEditingTrack(null);
    } catch (err) {
      console.error("Failed to save ID3 tags:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const toggleFavoriteTrack = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const res = await ipcService.toggleFavorite(id);
      setFilteredTracks(prev => prev.map(t => t.id === id ? { ...t, isFavorite: res.isFavorite } : t));
    } catch (err) {
      console.error("Toggle favorite error:", err);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="flex flex-col h-full overflow-hidden text-slate-200 select-none">
      {/* Column Browser Header */}
      {!filters.smartPlaylist && (
        <div className="grid grid-cols-3 h-48 border-b border-white/10 bg-black/20 backdrop-blur-md flex-shrink-0">
          {/* Genre Column */}
          <div className="border-r border-white/10 flex flex-col h-full">
            <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-white/10 bg-white/5 flex items-center justify-between">
              <span>Genre</span>
              <span className="text-[10px] font-mono bg-white/10 px-1.5 py-0.5 rounded text-slate-300">
                {genres.length - 1}
              </span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-0.5">
              {genres.map(g => (
                <button
                  key={g}
                  onClick={() => handleSelectGenre(g)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 flex items-center justify-between ${
                    filters.genre === g 
                      ? 'bg-indigo-600 text-white shadow' 
                      : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <span className="truncate">{g}</span>
                  {filters.genre === g && <Check className="w-3.5 h-3.5 flex-shrink-0 ml-2" />}
                </button>
              ))}
            </div>
          </div>

          {/* Artist Column */}
          <div className="border-r border-white/10 flex flex-col h-full">
            <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-white/10 bg-white/5 flex items-center justify-between">
              <span>Artist</span>
              <span className="text-[10px] font-mono bg-white/10 px-1.5 py-0.5 rounded text-slate-300">
                {artists.length - 1}
              </span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-0.5">
              {artists.map(a => (
                <button
                  key={a}
                  onClick={() => handleSelectArtist(a)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 flex items-center justify-between ${
                    filters.artist === a 
                      ? 'bg-indigo-600 text-white shadow' 
                      : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <span className="truncate">{a}</span>
                  {filters.artist === a && <Check className="w-3.5 h-3.5 flex-shrink-0 ml-2" />}
                </button>
              ))}
            </div>
          </div>

          {/* Album Column */}
          <div className="flex flex-col h-full">
            <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-white/10 bg-white/5 flex items-center justify-between">
              <span>Album</span>
              <span className="text-[10px] font-mono bg-white/10 px-1.5 py-0.5 rounded text-slate-300">
                {albums.length - 1}
              </span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-0.5">
              {albums.map(alb => (
                <button
                  key={alb}
                  onClick={() => handleSelectAlbum(alb)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 flex items-center justify-between ${
                    filters.album === alb 
                      ? 'bg-indigo-600 text-white shadow' 
                      : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <span className="truncate">{alb}</span>
                  {filters.album === alb && <Check className="w-3.5 h-3.5 flex-shrink-0 ml-2" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Track Table Header */}
      <div className="flex-1 flex flex-col overflow-hidden bg-black/10 backdrop-blur-xl">
        <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-slate-400 bg-white/5 flex-shrink-0 items-center">
          <div className="col-span-5 flex items-center space-x-2">
            <span>Title</span>
          </div>
          <div className="col-span-3">Artist</div>
          <div className="col-span-2">Album</div>
          <div className="col-span-1 text-center">Codec</div>
          <div className="col-span-1 text-right">Time</div>
        </div>

        {/* Track List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-white/5">
          {filteredTracks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-3">
              <Music className="w-12 h-12 text-slate-600 stroke-[1.5]" />
              <p className="text-sm font-medium">No local tracks match the selected filters.</p>
            </div>
          ) : (
            filteredTracks.map((track, idx) => {
              const isCurrent = currentTrack?.id === track.id;
              return (
                <div
                  key={track.id + idx}
                  onClick={() => playTrack(track, filteredTracks)}
                  className={`grid grid-cols-12 gap-4 px-6 py-3 items-center text-xs transition-all duration-150 group cursor-pointer ${
                    isCurrent 
                      ? 'bg-white/15 text-white font-semibold border-l-4 border-indigo-500' 
                      : 'hover:bg-white/5 text-slate-300'
                  }`}
                >
                  {/* Title & Cover */}
                  <div className="col-span-5 flex items-center space-x-3 overflow-hidden">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex-shrink-0 overflow-hidden relative flex items-center justify-center shadow">
                      {track.coverArt ? (
                        <img src={track.coverArt} alt={track.title} className="w-full h-full object-cover" />
                      ) : (
                        <Music className="w-4 h-4 text-slate-400" />
                      )}
                      
                      {/* Hover / Play Overlay */}
                      <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-150 ${
                        isCurrent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}>
                        {isCurrent && isPlaying ? (
                          <Pause className="w-4 h-4 text-indigo-400 fill-indigo-400" onClick={(e) => { e.stopPropagation(); togglePlayPause(); }} />
                        ) : (
                          <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                        )}
                      </div>
                    </div>

                    <div className="truncate flex-1">
                      <div className={`truncate ${isCurrent ? 'text-indigo-400 font-bold' : 'text-white font-medium'}`}>
                        {track.title}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate flex items-center gap-1.5 mt-0.5 font-normal">
                        <span>{track.genre}</span>
                        {track.lossless === 1 && (
                          <span className="text-[9px] px-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded font-mono">
                            LOSSLESS
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Artist */}
                  <div className="col-span-3 truncate text-slate-300 group-hover:text-white transition-colors duration-150">
                    {track.artist}
                  </div>

                  {/* Album */}
                  <div className="col-span-2 truncate text-slate-400 group-hover:text-slate-200 transition-colors duration-150">
                    {track.album}
                  </div>

                  {/* Codec */}
                  <div className="col-span-1 text-center font-mono text-[11px]">
                    <span className={`px-2 py-0.5 rounded-full border ${
                      track.lossless === 1 
                        ? 'bg-purple-500/10 text-purple-300 border-purple-500/30 font-semibold' 
                        : 'bg-white/5 text-slate-400 border-white/10'
                    }`}>
                      {track.codec || 'MP3'}
                    </span>
                  </div>

                  {/* Time & Actions */}
                  <div className="col-span-1 flex items-center justify-end space-x-2">
                    <span className="font-mono text-slate-400 group-hover:hidden">
                      {formatDuration(track.duration)}
                    </span>

                    {/* Quick Actions on Hover */}
                    <div className="hidden group-hover:flex items-center space-x-1">
                      <button
                        title="Add to Favorites"
                        onClick={(e) => toggleFavoriteTrack(track.id, e)}
                        className="p-1 rounded-md hover:bg-white/10 text-slate-300 hover:text-pink-400 transition-colors"
                      >
                        <Heart className={`w-4 h-4 ${track.isFavorite === 1 ? 'text-pink-500 fill-pink-500' : ''}`} />
                      </button>
                      <button 
                        title="Play Next in Queue"
                        onClick={(e) => { e.stopPropagation(); playNext(track); }}
                        className="p-1 rounded-md hover:bg-white/10 text-slate-300 hover:text-indigo-400 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button 
                        title="Edit ID3 Tags"
                        onClick={(e) => startEditing(track, e)}
                        className="p-1 rounded-md hover:bg-white/10 text-slate-300 hover:text-emerald-400 transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Robust ID3 Tag Editing Modal */}
      {editingTrack && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xl z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900/90 border border-white/20 shadow-2xl p-6 text-white space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                  <Tag className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Edit ID3 Metadata</h3>
                  <p className="text-xs text-slate-400 font-mono truncate max-w-[250px]">
                    {editingTrack.filePath}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setEditingTrack(null)}
                className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={saveID3Tags} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Title</label>
                <input 
                  type="text" 
                  value={editForm.title} 
                  onChange={e => setEditForm({ ...editForm, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                  required 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Artist</label>
                  <input 
                    type="text" 
                    value={editForm.artist} 
                    onChange={e => setEditForm({ ...editForm, artist: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                    required 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Album</label>
                  <input 
                    type="text" 
                    value={editForm.album} 
                    onChange={e => setEditForm({ ...editForm, album: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                    required 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Genre</label>
                  <input 
                    type="text" 
                    value={editForm.genre} 
                    onChange={e => setEditForm({ ...editForm, genre: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                    required 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Year</label>
                  <input 
                    type="number" 
                    value={editForm.year} 
                    onChange={e => setEditForm({ ...editForm, year: parseInt(e.target.value) || 2026 })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors font-mono"
                    required 
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingTrack(null)}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold tracking-wide transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white text-xs font-semibold tracking-wide transition-all shadow-lg shadow-indigo-500/30 flex items-center space-x-2"
                >
                  {isSaving ? <span>Saving...</span> : <span>Save Changes</span>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
