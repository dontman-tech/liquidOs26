import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Track, ipcService } from './services/ipc';

interface QueueItem {
  track: Track;
  id: string; // unique queue instance id
}

interface PlayerContextType {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  crossfade: number; // 0 to 10 seconds
  queue: QueueItem[];
  history: Track[];
  isShuffle: boolean;
  repeatMode: 'off' | 'queue' | 'track';
  dominantColor: string; // rgb(r,g,b)
  currentLyricLine: string;
  activePlaylistName: string;
  
  // Actions
  playTrack: (track: Track, playlist?: Track[]) => void;
  togglePlayPause: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (time: number) => void;
  setVolume: (vol: number) => void;
  setCrossfade: (seconds: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  addToQueue: (track: Track) => void;
  playNext: (track: Track) => void;
  removeFromQueue: (index: number) => void;
  clearQueue: () => void;
  setActivePlaylistName: (name: string) => void;
  refreshLibrary: () => Promise<void>;
  allTracks: Track[];
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [allTracks, setAllTracks] = useState<Track[]>([]);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(180);
  const [volume, setVolumeState] = useState<number>(0.85);
  const [crossfade, setCrossfade] = useState<number>(5); // 5-second Power Crossfade default
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [history, setHistory] = useState<Track[]>([]);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [repeatMode, setRepeatMode] = useState<'off' | 'queue' | 'track'>('off');
  const [dominantColor, setDominantColor] = useState<string>('rgb(99, 102, 241)'); // Indigo default
  const [currentLyricLine, setCurrentLyricLine] = useState<string>('Playing local track from disk...');
  const [activePlaylistName, setActivePlaylistName] = useState<string>('All Tracks');

  // Web Audio API & Audio Element Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const primaryAudioRef = useRef<HTMLAudioElement | null>(null);
  const primaryGainRef = useRef<GainNode | null>(null);
  
  const secondaryAudioRef = useRef<HTMLAudioElement | null>(null);
  const secondaryGainRef = useRef<GainNode | null>(null);

  const isCrossfadingRef = useRef<boolean>(false);
  const activeAudioIndexRef = useRef<number>(1); // 1 = primary, 2 = secondary
  const animFrameRef = useRef<number | null>(null);

  // Initialize Library & Audio Context
  useEffect(() => {
    const loadLibrary = async () => {
      const tracks = await ipcService.getTracks();
      setAllTracks(tracks);
      if (tracks.length > 0 && !currentTrack) {
        setCurrentTrack(tracks[0]);
        setDuration(tracks[0].duration || 180);
        extractDominantColor(tracks[0].coverArt);
      }
    };
    loadLibrary();

    // Setup Media Key Shortcuts
    const cleanupShortcut = ipcService.onMediaShortcut((action) => {
      if (action === 'play-pause') togglePlayPause();
      if (action === 'next') nextTrack();
      if (action === 'previous') prevTrack();
    });

    // Setup Web Audio API Nodes
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioCtx();

      // Create primary audio element
      const audio1 = new Audio();
      audio1.crossOrigin = "anonymous";
      const source1 = audioContextRef.current.createMediaElementSource(audio1);
      const gain1 = audioContextRef.current.createGain();
      source1.connect(gain1);
      gain1.connect(audioContextRef.current.destination);
      gain1.gain.value = volume;
      primaryAudioRef.current = audio1;
      primaryGainRef.current = gain1;

      // Create secondary audio element for crossfading
      const audio2 = new Audio();
      audio2.crossOrigin = "anonymous";
      const source2 = audioContextRef.current.createMediaElementSource(audio2);
      const gain2 = audioContextRef.current.createGain();
      source2.connect(gain2);
      gain2.connect(audioContextRef.current.destination);
      gain2.gain.value = 0; // Starts muted
      secondaryAudioRef.current = audio2;
      secondaryGainRef.current = gain2;

    } catch (e) {
      console.error("Web Audio API initialization error:", e);
    }

    return () => {
      if (cleanupShortcut && typeof cleanupShortcut === 'function') cleanupShortcut();
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, []);

  const refreshLibrary = async () => {
    const tracks = await ipcService.getTracks();
    setAllTracks(tracks);
  };

  // Helper to get active audio element
  const getActiveAudio = () => {
    return activeAudioIndexRef.current === 1 ? primaryAudioRef.current : secondaryAudioRef.current;
  };

  const getActiveGain = () => {
    return activeAudioIndexRef.current === 1 ? primaryGainRef.current : secondaryGainRef.current;
  };

  const getInactiveAudio = () => {
    return activeAudioIndexRef.current === 1 ? secondaryAudioRef.current : primaryAudioRef.current;
  };

  const getInactiveGain = () => {
    return activeAudioIndexRef.current === 1 ? secondaryGainRef.current : primaryGainRef.current;
  };

  // Extract Dominant Color from Album Art using Canvas
  const extractDominantColor = (coverUrl: string | null) => {
    if (!coverUrl) {
      setDominantColor('rgb(30, 41, 59)'); // Slate fallback
      return;
    }

    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      canvas.width = 60;
      canvas.height = 60;
      ctx.drawImage(img, 0, 0, 60, 60);
      const data = ctx.getImageData(0, 0, 60, 60).data;
      let r = 0, g = 0, b = 0;
      const count = data.length / 4;
      for (let i = 0; i < data.length; i += 4) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
      }
      r = Math.floor(r / count);
      g = Math.floor(g / count);
      b = Math.floor(b / count);

      // Ensure color is vibrant enough for Liquid Glass
      if (r < 40 && g < 40 && b < 40) { r += 40; g += 40; b += 40; }
      setDominantColor(`rgb(${r}, ${g}, ${b})`);
    };
    img.onerror = () => setDominantColor('rgb(79, 70, 229)');
    img.src = coverUrl;
  };

  // Parse LRC Lyrics & find current line
  const updateLyrics = (time: number, lyricsText: string) => {
    if (!lyricsText) {
      setCurrentLyricLine('Instrumental / No Lyrics');
      return;
    }
    const lines = lyricsText.split('\n');
    let currentLine = '';
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const match = line.match(/\[(\d+):(\d+\.?\d*)\](.*)/);
      if (match) {
        const min = parseInt(match[1], 10);
        const sec = parseFloat(match[2]);
        const timestamp = min * 60 + sec;
        if (time >= timestamp) {
          currentLine = match[3].trim() || currentLine;
        } else {
          break;
        }
      } else if (!currentLine && i === 0) {
        currentLine = line; // fallback
      }
    }
    setCurrentLyricLine(currentLine || 'Playing local audio track...');
  };

  // Timeupdate & Power Crossfade Monitor loop
  useEffect(() => {
    const updateLoop = () => {
      const activeAudio = getActiveAudio();
      if (activeAudio && isPlaying) {
        const curr = activeAudio.currentTime;
        const dur = activeAudio.duration || currentTrack?.duration || 180;
        setCurrentTime(curr);
        setDuration(dur);

        if (currentTrack) {
          updateLyrics(curr, currentTrack.lyrics);
        }

        // Check for Power Crossfade initiation
        if (crossfade > 0 && dur - curr <= crossfade && !isCrossfadingRef.current && queue.length > 0) {
          initiateCrossfade();
        } else if (curr >= dur - 0.1 && !isCrossfadingRef.current) {
          // Standard track end
          if (repeatMode === 'track') {
            activeAudio.currentTime = 0;
            activeAudio.play().catch(() => {});
          } else {
            nextTrack();
          }
        }
      }
      animFrameRef.current = requestAnimationFrame(updateLoop);
    };

    if (isPlaying) {
      animFrameRef.current = requestAnimationFrame(updateLoop);
    }
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, currentTrack, crossfade, queue, repeatMode]);

  // Initiate 5-second Power Crossfade
  const initiateCrossfade = () => {
    if (queue.length === 0 || !audioContextRef.current) return;
    isCrossfadingRef.current = true;

    const nextQueueItem = queue[0];
    const nextTrackData = nextQueueItem.track;
    const inactiveAudio = getInactiveAudio();
    const inactiveGain = getInactiveGain();
    const activeGain = getActiveGain();

    if (!inactiveAudio || !inactiveGain || !activeGain) return;

    // Set source for next audio
    inactiveAudio.src = nextTrackData.audioUrl || nextTrackData.filePath;
    inactiveAudio.currentTime = 0;

    // Ramps
    const now = audioContextRef.current.currentTime;
    activeGain.gain.setValueAtTime(volume, now);
    activeGain.gain.linearRampToValueAtTime(0, now + crossfade);

    inactiveGain.gain.setValueAtTime(0, now);
    inactiveGain.gain.linearRampToValueAtTime(volume, now + crossfade);

    inactiveAudio.play().then(() => {
      // Switch active index after crossfade duration
      setTimeout(() => {
        const oldActiveAudio = getActiveAudio();
        if (oldActiveAudio) oldActiveAudio.pause();
        
        // Update state
        activeAudioIndexRef.current = activeAudioIndexRef.current === 1 ? 2 : 1;
        isCrossfadingRef.current = false;
        
        if (currentTrack) setHistory(prev => [currentTrack, ...prev]);
        setCurrentTrack(nextTrackData);
        setQueue(prev => prev.slice(1));
        extractDominantColor(nextTrackData.coverArt);
        ipcService.incrementPlayCount(nextTrackData.id);

      }, crossfade * 1000);
    }).catch(e => {
      console.error("Crossfade play error:", e);
      isCrossfadingRef.current = false;
      nextTrack();
    });
  };

  const playTrack = (track: Track, playlist?: Track[]) => {
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }

    if (currentTrack) {
      setHistory(prev => [currentTrack, ...prev]);
    }

    setCurrentTrack(track);
    setIsPlaying(true);
    setCurrentTime(0);
    setDuration(track.duration || 180);
    extractDominantColor(track.coverArt);
    ipcService.incrementPlayCount(track.id);

    // Setup active audio
    const activeAudio = getActiveAudio();
    const activeGain = getActiveGain();
    if (activeAudio && activeGain) {
      activeAudio.src = track.audioUrl || track.filePath;
      activeAudio.currentTime = 0;
      activeGain.gain.setValueAtTime(volume, audioContextRef.current?.currentTime || 0);
      activeAudio.play().catch(e => console.error("Play error:", e));
    }

    // Populate queue if playlist provided
    if (playlist) {
      const currentIndex = playlist.findIndex(t => t.id === track.id);
      let upcoming = playlist.slice(currentIndex + 1);
      if (isShuffle) {
        upcoming = [...upcoming].sort(() => Math.random() - 0.5);
      }
      setQueue(upcoming.map(t => ({ track: t, id: t.id + '_' + Math.random() })));
    }
  };

  const togglePlayPause = () => {
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }

    const activeAudio = getActiveAudio();
    if (!activeAudio) return;

    if (isPlaying) {
      activeAudio.pause();
      setIsPlaying(false);
    } else {
      if (!currentTrack && allTracks.length > 0) {
        playTrack(allTracks[0], allTracks);
        return;
      }
      activeAudio.play().then(() => setIsPlaying(true)).catch(e => console.error("Play error:", e));
    }
  };

  const nextTrack = () => {
    if (queue.length > 0) {
      const nextItem = queue[0];
      setQueue(prev => prev.slice(1));
      playTrack(nextItem.track);
    } else if (repeatMode === 'queue' && allTracks.length > 0) {
      playTrack(allTracks[0], allTracks);
    } else {
      setIsPlaying(false);
      const activeAudio = getActiveAudio();
      if (activeAudio) activeAudio.pause();
    }
  };

  const prevTrack = () => {
    const activeAudio = getActiveAudio();
    if (activeAudio && activeAudio.currentTime > 3) {
      activeAudio.currentTime = 0;
      setCurrentTime(0);
    } else if (history.length > 0) {
      const prev = history[0];
      setHistory(h => h.slice(1));
      playTrack(prev);
    }
  };

  const seek = (time: number) => {
    const activeAudio = getActiveAudio();
    if (activeAudio) {
      activeAudio.currentTime = time;
      setCurrentTime(time);
    }
  };

  const setVolume = (vol: number) => {
    setVolumeState(vol);
    const activeGain = getActiveGain();
    if (activeGain && audioContextRef.current) {
      activeGain.gain.setValueAtTime(vol, audioContextRef.current.currentTime);
    }
  };

  const toggleShuffle = () => {
    setIsShuffle(prev => {
      const next = !prev;
      if (next && queue.length > 0) {
        setQueue(q => [...q].sort(() => Math.random() - 0.5));
      }
      return next;
    });
  };

  const toggleRepeat = () => {
    setRepeatMode(prev => {
      if (prev === 'off') return 'queue';
      if (prev === 'queue') return 'track';
      return 'off';
    });
  };

  const addToQueue = (track: Track) => {
    setQueue(prev => [...prev, { track, id: track.id + '_' + Math.random() }]);
  };

  const playNext = (track: Track) => {
    setQueue(prev => [{ track, id: track.id + '_' + Math.random() }, ...prev]);
  };

  const removeFromQueue = (index: number) => {
    setQueue(prev => prev.filter((_, i) => i !== index));
  };

  const clearQueue = () => {
    setQueue([]);
  };

  return (
    <PlayerContext.Provider value={{
      currentTrack, isPlaying, currentTime, duration, volume, crossfade, queue, history,
      isShuffle, repeatMode, dominantColor, currentLyricLine, activePlaylistName,
      playTrack, togglePlayPause, nextTrack, prevTrack, seek, setVolume, setCrossfade,
      toggleShuffle, toggleRepeat, addToQueue, playNext, removeFromQueue, clearQueue,
      setActivePlaylistName, refreshLibrary, allTracks
    }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) throw new Error("usePlayer must be used within a PlayerProvider");
  return context;
};
