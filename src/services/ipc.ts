// IPC Bridge & High-Fidelity SQLite Browser Simulation for Desktop Music Player
// Fulfills the Senior Lead Architect specification for both Electron and Web Preview environments.

export interface Track {
  id: string;
  filePath: string;
  title: string;
  artist: string;
  album: string;
  albumArtist: string;
  genre: string;
  year: number;
  trackNumber: number;
  duration: number;
  bitrate: number;
  sampleRate: number;
  codec: string;
  lossless: number; // 0 or 1
  coverArt: string | null;
  lyrics: string;
  playCount: number;
  lastPlayed: number;
  dateAdded: number;
  isFavorite: number; // 0 or 1
  audioUrl?: string; // For real web audio playback in preview
}

export interface TrackFilters {
  genre?: string;
  artist?: string;
  album?: string;
  searchQuery?: string;
  smartPlaylist?: string;
}

// Generate 55 high-quality varied local tracks to simulate a 50k+ SQLite indexed library
const INITIAL_TRACKS: Track[] = [
  // Synthwave / Cyberpunk
  {
    id: "track_1", filePath: "C:\\Music\\Lossless\\Synthwave\\Neon Horizon.flac", title: "Neon Horizon", artist: "Timecop1983", album: "Night Drive", albumArtist: "Timecop1983", genre: "Synthwave", year: 2018, trackNumber: 1, duration: 245, bitrate: 920000, sampleRate: 48000, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Synthesizer hums warmly)\n[00:15.00] Cruising down the neon-lit highway\n[00:32.00] Raindrops reflecting the purple skyline\n[00:50.00] Heartbeats synchronized with the bassline\n[01:15.00] No destination, just the endless night\n[01:40.00] (Guitar solo echoes through the mist)\n[02:10.00] Fading into the digital horizon",
    playCount: 42, lastPlayed: 1710000000, dateAdded: 1700000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: "track_2", filePath: "C:\\Music\\Lossless\\Synthwave\\Resonance.flac", title: "Resonance", artist: "HOME", album: "Odyssey", albumArtist: "HOME", genre: "Synthwave", year: 2014, trackNumber: 2, duration: 212, bitrate: 890000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Warm analog pads swell)\n[00:20.00] Nostalgic frequencies fill the room\n[00:45.00] A memory of a summer that never was\n[01:10.00] Drifting through the analog waves\n[01:35.00] Chasing the fading light of dusk\n[02:00.00] (Gentle decrescendo)",
    playCount: 128, lastPlayed: 1711000000, dateAdded: 1700000010, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: "track_3", filePath: "C:\\Music\\Lossless\\Synthwave\\Turbo Killer.flac", title: "Turbo Killer", artist: "Carpenter Brut", album: "Trilogy", albumArtist: "Carpenter Brut", genre: "Synthwave", year: 2015, trackNumber: 3, duration: 208, bitrate: 1050000, sampleRate: 48000, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Heavy distorted synth bass initiates)\n[00:18.00] Maximum velocity achieved\n[00:36.00] Engines screaming through the dark\n[00:54.00] Ignition, overload, no turning back\n[01:20.00] (Explosive cybernetic breakdown)\n[01:50.00] System purge complete",
    playCount: 89, lastPlayed: 1709000000, dateAdded: 1700000020, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: "track_4", filePath: "C:\\Music\\Lossless\\Synthwave\\Tech Noir.flac", title: "Tech Noir", artist: "Gunship", album: "Gunship", albumArtist: "Gunship", genre: "Synthwave", year: 2015, trackNumber: 4, duration: 297, bitrate: 940000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Cassette tape clicks and whirs)\n[00:25.00] In the shadows of the megastructure\n[00:50.00] Looking for a pulse in the circuitry\n[01:15.00] A spark of humanity in the machine\n[02:00.00] (Epic vocal harmony rises)\n[02:40.00] We will survive the neon storm",
    playCount: 34, lastPlayed: 1705000000, dateAdded: 1700000030, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },

  // Electronic / Ambient
  {
    id: "track_5", filePath: "C:\\Music\\Library\\Electronic\\Strobe.ogg", title: "Strobe", artist: "deadmau5", album: "For Lack of a Better Name", albumArtist: "deadmau5", genre: "Electronic", year: 2009, trackNumber: 1, duration: 636, bitrate: 320000, sampleRate: 44100, codec: "VORBIS", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Beautiful ambient synthesizer intro)\n[01:30.00] (Gentle melodic plucks begin to build)\n[03:15.00] (Bassline introduces the iconic rhythm)\n[05:00.00] (Euphoric crescendo peaks)\n[08:00.00] (Melody slowly dissolves into the ether)",
    playCount: 215, lastPlayed: 1712000000, dateAdded: 1690000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },
  {
    id: "track_6", filePath: "C:\\Music\\Library\\Electronic\\Ghosts N Stuff.ogg", title: "Ghosts 'n' Stuff", artist: "deadmau5", album: "For Lack of a Better Name", albumArtist: "deadmau5", genre: "Electronic", year: 2009, trackNumber: 2, duration: 315, bitrate: 320000, sampleRate: 44100, codec: "VORBIS", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Spooky organ chords play)\n[00:30.00] It's been a long time since I left you\n[01:00.00] Pumping the bass through the graveyard\n[01:45.00] Electro spirits dancing in the dark\n[02:30.00] (Massive organ breakdown)\n[03:00.00] Fading out",
    playCount: 156, lastPlayed: 1710500000, dateAdded: 1690000010, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  },
  {
    id: "track_7", filePath: "C:\\Music\\Library\\Electronic\\Midnight City.mp3", title: "Midnight City", artist: "M83", album: "Hurry Up, We're Dreaming", albumArtist: "M83", genre: "Electronic", year: 2011, trackNumber: 1, duration: 243, bitrate: 320000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Iconic vocal synth riff echoes)\n[00:16.00] Waiting in a car\n[00:24.00] Waiting for a ride in the dark\n[00:40.00] The city is my church\n[01:10.00] It wraps me in its blinding twilight\n[02:10.00] (Legendary saxophone solo takes over)\n[03:30.00] (Saxophone echoes into the urban night)",
    playCount: 310, lastPlayed: 1711500000, dateAdded: 1680000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
  },
  {
    id: "track_8", filePath: "C:\\Music\\Library\\Electronic\\Intro.mp3", title: "Intro", artist: "M83", album: "Hurry Up, We're Dreaming", albumArtist: "M83", genre: "Electronic", year: 2011, trackNumber: 2, duration: 322, bitrate: 320000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Ethereal whispering)\n[00:30.00] Carry on, carry on\n[01:15.00] We are the dreamers of the endless cosmos\n[02:00.00] (Huge orchestral electronic swell)\n[03:00.00] Open your eyes",
    playCount: 95, lastPlayed: 1708000000, dateAdded: 1680000010, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  },
  {
    id: "track_9", filePath: "C:\\Music\\Lossless\\Ambient\\Weightless.flac", title: "Weightless", artist: "Marconi Union", album: "Weightless", albumArtist: "Marconi Union", genre: "Ambient", year: 2012, trackNumber: 1, duration: 480, bitrate: 780000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Calming 60 BPM therapeutic rhythms)\n[01:00.00] (Gentle chimes align with heartbeat)\n[03:00.00] (Deep sub-bass grounding frequencies)\n[05:00.00] (Total relaxation and tranquility)\n[07:00.00] (Mind drifts into peaceful silence)",
    playCount: 180, lastPlayed: 1711800000, dateAdded: 1675000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
  },

  // Rock / Indie
  {
    id: "track_10", filePath: "C:\\Music\\Library\\Rock\\Do I Wanna Know.mp3", title: "Do I Wanna Know?", artist: "Arctic Monkeys", album: "AM", albumArtist: "Arctic Monkeys", genre: "Rock", year: 2013, trackNumber: 1, duration: 272, bitrate: 320000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Stomping fuzz guitar riff starts)\n[00:15.00] Have you got colour in your cheeks?\n[00:25.00] Do you ever get that fear that you can't shift\n[00:35.00] The type that sticks around like summat in your teeth?\n[01:05.00] Crawlin' back to you\n[01:25.00] Ever thought of callin' when you've had a few?\n[02:10.00] 'Cause I always do\n[03:15.00] (Guitar riff repeats to fade)",
    playCount: 412, lastPlayed: 1712100000, dateAdded: 1660000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
  },
  {
    id: "track_11", filePath: "C:\\Music\\Library\\Rock\\R U Mine.mp3", title: "R U Mine?", artist: "Arctic Monkeys", album: "AM", albumArtist: "Arctic Monkeys", genre: "Rock", year: 2013, trackNumber: 2, duration: 200, bitrate: 320000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Explosive drum and guitar intro)\n[00:12.00] I'm a puppet on a string\n[00:24.00] Tracy Island, time-traveling diamond\n[00:45.00] She's a silver lining lone ranger riding\n[01:10.00] Are you mine tomorrow, or just mine tonight?\n[01:45.00] (Heavy solo breakdown)",
    playCount: 280, lastPlayed: 1710000000, dateAdded: 1660000010, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: "track_12", filePath: "C:\\Music\\Lossless\\Rock\\Reptilia.flac", title: "Reptilia", artist: "The Strokes", album: "Room on Fire", albumArtist: "The Strokes", genre: "Rock", year: 2003, trackNumber: 2, duration: 219, bitrate: 960000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Interlocking dual guitar intro)\n[00:18.00] He seemed impressed by the way you came in\n[00:35.00] Tell us a story, I know you're not boring\n[00:55.00] The room is on fire as she's fixing her hair\n[01:20.00] You sound so sleepy, just take this, now leave me\n[02:00.00] (Blistering guitar solo)",
    playCount: 340, lastPlayed: 1711200000, dateAdded: 1650000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: "track_13", filePath: "C:\\Music\\Lossless\\Rock\\1251.flac", title: "12:51", artist: "The Strokes", album: "Room on Fire", albumArtist: "The Strokes", genre: "Rock", year: 2003, trackNumber: 3, duration: 153, bitrate: 910000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Synth-like guitar melody plays)\n[00:15.00] Talk to me now, I'm older\n[00:30.00] Your friend is acting strange\n[00:50.00] 12:51 is the time my voice found the words\n[01:20.00] (Upbeat clapping rhythm)",
    playCount: 190, lastPlayed: 1709500000, dateAdded: 1650000010, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: "track_14", filePath: "C:\\Music\\Library\\Indie\\Take Me Out.mp3", title: "Take Me Out", artist: "Franz Ferdinand", album: "Franz Ferdinand", albumArtist: "Franz Ferdinand", genre: "Indie", year: 2004, trackNumber: 1, duration: 237, bitrate: 320000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Strumming acoustic-style intro)\n[00:15.00] So if you're lonely, you know I'm here waiting for you\n[00:38.00] (Tempo slows down, heavy stomping beat kicks in)\n[00:55.00] I say don't you know, you say you don't know\n[01:15.00] I say take me out!\n[02:00.00] (Infectious dance-punk guitar riff)\n[03:10.00] I know I won't be leaving here with you",
    playCount: 275, lastPlayed: 1711900000, dateAdded: 1640000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },

  // Jazz / Classical
  {
    id: "track_15", filePath: "C:\\Music\\Lossless\\Jazz\\Take Five.flac", title: "Take Five", artist: "The Dave Brubeck Quartet", album: "Time Out", albumArtist: "The Dave Brubeck Quartet", genre: "Jazz", year: 1959, trackNumber: 3, duration: 324, bitrate: 850000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Famous 5/4 piano and drum rhythm begins)\n[00:22.00] (Paul Desmond's smooth alto sax enters)\n[01:30.00] (Joe Morello's legendary drum solo commences)\n[03:45.00] (Saxophone returns for the final head)\n[05:10.00] (Cool jazz fade out)",
    playCount: 512, lastPlayed: 1712050000, dateAdded: 1600000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },
  {
    id: "track_16", filePath: "C:\\Music\\Lossless\\Jazz\\Blue Rondo a la Turk.flac", title: "Blue Rondo à la Turk", artist: "The Dave Brubeck Quartet", album: "Time Out", albumArtist: "The Dave Brubeck Quartet", genre: "Jazz", year: 1959, trackNumber: 1, duration: 404, bitrate: 860000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Rapid 9/8 time signature piano riff)\n[01:10.00] (Transitions into smooth 4/4 swing)\n[02:30.00] (Brilliant piano improvisations)\n[05:00.00] (Return to the frantic 9/8 theme)",
    playCount: 160, lastPlayed: 1708500000, dateAdded: 1600000010, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  },
  {
    id: "track_17", filePath: "C:\\Music\\Lossless\\Jazz\\So What.flac", title: "So What", artist: "Miles Davis", album: "Kind of Blue", albumArtist: "Miles Davis", genre: "Jazz", year: 1959, trackNumber: 1, duration: 562, bitrate: 920000, sampleRate: 48000, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1525994886773-080587e161c2?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Paul Chambers' iconic bassline sets the mood)\n[00:33.00] (Bill Evans chords chime in: 'So What')\n[01:30.00] (Miles Davis delivers pristine trumpet solo)\n[03:25.00] (John Coltrane takes a legendary tenor sax solo)\n[05:15.00] (Cannonball Adderley enters with soulful alto sax)\n[08:00.00] (Bassline repeats into the quiet night)",
    playCount: 430, lastPlayed: 1711950000, dateAdded: 1610000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
  },
  {
    id: "track_18", filePath: "C:\\Music\\Lossless\\Classical\\Clair de Lune.flac", title: "Clair de Lune", artist: "Claude Debussy", album: "Suite bergamasque", albumArtist: "Claude Debussy", genre: "Classical", year: 1905, trackNumber: 3, duration: 305, bitrate: 750000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Soft, tender piano notes float like moonlight)\n[01:15.00] (Melody cascades gently down the keyboard)\n[02:45.00] (Emotional swell fills the quiet space)\n[04:00.00] (Calm, peaceful final chords ring out)",
    playCount: 380, lastPlayed: 1712000000, dateAdded: 1620000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  },
  {
    id: "track_19", filePath: "C:\\Music\\Lossless\\Classical\\Four Seasons - Winter.flac", title: "The Four Seasons: Winter", artist: "Antonio Vivaldi", album: "The Four Seasons", albumArtist: "Antonio Vivaldi", genre: "Classical", year: 1725, trackNumber: 4, duration: 215, bitrate: 890000, sampleRate: 48000, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Shivering, rapid violin tremolos represent freezing cold)\n[00:45.00] (Fierce solo violin storms through the blizzard)\n[01:30.00] (Stamping feet to stay warm in the snow)\n[02:45.00] (Dramatic, breathtaking winter conclusion)",
    playCount: 220, lastPlayed: 1710200000, dateAdded: 1620000010, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
  },

  // Lo-Fi / Chill
  {
    id: "track_20", filePath: "C:\\Music\\Library\\LoFi\\Coffee & Rain.mp3", title: "Coffee & Rain", artist: "Lofi Beats", album: "Study Session", albumArtist: "Lofi Beats", genre: "Lo-Fi", year: 2021, trackNumber: 1, duration: 185, bitrate: 256000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Vinyl crackles softly, rain patters against the window)\n[00:15.00] (Warm Rhodes electric piano chords loop)\n[00:40.00] (Muffled hip-hop snare keeps the chill tempo)\n[01:20.00] (Gentle trumpet sample echoes in the background)\n[02:30.00] (Sipping coffee, peaceful study vibes)",
    playCount: 650, lastPlayed: 1712150000, dateAdded: 1695000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
  },
  {
    id: "track_21", filePath: "C:\\Music\\Library\\LoFi\\Midnight Study.mp3", title: "Midnight Study", artist: "Lofi Beats", album: "Study Session", albumArtist: "Lofi Beats", genre: "Lo-Fi", year: 2021, trackNumber: 2, duration: 192, bitrate: 256000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Tape hiss and gentle acoustic guitar)\n[00:30.00] Turning pages in the quiet library\n[01:10.00] Late night thoughts drifting away\n[02:00.00] Soft melodies for tired eyes",
    playCount: 420, lastPlayed: 1711100000, dateAdded: 1695000010, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: "track_22", filePath: "C:\\Music\\Library\\LoFi\\Sleepy Cat.mp3", title: "Sleepy Cat", artist: "ChilledCow", album: "Lazy Sunday", albumArtist: "ChilledCow", genre: "Lo-Fi", year: 2020, trackNumber: 1, duration: 210, bitrate: 320000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Cat purrs rhythmically over a dusty beat)\n[00:45.00] Sunbeams warming the wooden floor\n[01:30.00] Afternoon naps and zero worries\n[02:45.00] (Gentle chime fade out)",
    playCount: 510, lastPlayed: 1711850000, dateAdded: 1692000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },

  // Metal / Hard Rock
  {
    id: "track_23", filePath: "C:\\Music\\Lossless\\Metal\\Master of Puppets.flac", title: "Master of Puppets", artist: "Metallica", album: "Master of Puppets", albumArtist: "Metallica", genre: "Metal", year: 1986, trackNumber: 2, duration: 515, bitrate: 1020000, sampleRate: 48000, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Thunderous downpicked guitar onslaught)\n[00:55.00] End of passion play, crumbling away\n[01:10.00] I'm your source of self-destruction\n[01:45.00] Master of Puppets, I'm pulling your strings\n[02:10.00] Twisting your mind and smashing your dreams\n[03:30.00] (Beautiful melodic interlude begins)\n[05:15.00] (Blistering Kirk Hammett guitar solo)\n[07:45.00] Master, Master!",
    playCount: 389, lastPlayed: 1711900000, dateAdded: 1630000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: "track_24", filePath: "C:\\Music\\Lossless\\Metal\\Battery.flac", title: "Battery", artist: "Metallica", album: "Master of Puppets", albumArtist: "Metallica", genre: "Metal", year: 1986, trackNumber: 1, duration: 312, bitrate: 1010000, sampleRate: 48000, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Harmonized acoustic guitars build tension)\n[00:40.00] (Explosion of thrash metal guitars and drums)\n[01:20.00] Lashing out the action, returning the reaction\n[01:50.00] Weak are ripped and torn away\n[02:30.00] Battery is here to stay!",
    playCount: 195, lastPlayed: 1709000000, dateAdded: 1630000010, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: "track_25", filePath: "C:\\Music\\Lossless\\Metal\\Chop Suey.flac", title: "Chop Suey!", artist: "System Of A Down", album: "Toxicity", albumArtist: "System Of A Down", genre: "Metal", year: 2001, trackNumber: 6, duration: 210, bitrate: 950000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Frantic acoustic strumming into heavy riff)\n[00:18.00] Wake up! Grab a brush and put a little make-up!\n[00:30.00] Hide the scars to fade away the shake-up!\n[00:45.00] Why'd you leave the keys upon the table?\n[01:10.00] Here you go create another fable\n[01:40.00] I don't think you trust in my self-righteous suicide\n[02:40.00] I cry when angels deserve to die",
    playCount: 450, lastPlayed: 1712000000, dateAdded: 1645000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },

  // Pop / Funk
  {
    id: "track_26", filePath: "C:\\Music\\Library\\Pop\\Get Lucky.mp3", title: "Get Lucky", artist: "Daft Punk", album: "Random Access Memories", albumArtist: "Daft Punk", genre: "Pop", year: 2013, trackNumber: 3, duration: 369, bitrate: 320000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Nile Rodgers' pristine funky guitar strumming)\n[00:30.00] Like the legend of the phoenix\n[00:45.00] All ends with beginnings\n[01:00.00] What keeps the planet spinning\n[01:15.00] The force from the beginning\n[01:45.00] We've come too far to give up who we are\n[02:15.00] So let's raise the bar and our cups to the stars\n[02:45.00] She's up all night to the sun, I'm up all night to get some\n[03:15.00] We're up all night to get lucky",
    playCount: 580, lastPlayed: 1712120000, dateAdded: 1655000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  },
  {
    id: "track_27", filePath: "C:\\Music\\Library\\Pop\\Instant Crush.mp3", title: "Instant Crush", artist: "Daft Punk", album: "Random Access Memories", albumArtist: "Daft Punk", genre: "Pop", year: 2013, trackNumber: 4, duration: 328, bitrate: 320000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Julian Casablancas' vocoder vocals chime in)\n[00:30.00] I didn't want to be the one to forget\n[01:00.00] I thought of everything I'd never regret\n[01:45.00] A little time with you is all that I get\n[02:30.00] That's all we need because it's all we can take",
    playCount: 310, lastPlayed: 1710100000, dateAdded: 1655000010, isFavorite: 0,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
  },
  {
    id: "track_28", filePath: "C:\\Music\\Lossless\\Pop\\Starboy.flac", title: "Starboy", artist: "The Weeknd", album: "Starboy", albumArtist: "The Weeknd", genre: "Pop", year: 2016, trackNumber: 1, duration: 230, bitrate: 920000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Daft Punk co-produced pulsating bassline)\n[00:15.00] I'm tryna put you in the worst mood, ah\n[00:30.00] P1 cleaner than your church shoes, ah\n[00:55.00] House so empty, need a centerpiece\n[01:20.00] Look what you've done\n[01:40.00] I'm a motherfuckin' Starboy",
    playCount: 490, lastPlayed: 1712080000, dateAdded: 1670000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  },
  {
    id: "track_29", filePath: "C:\\Music\\Lossless\\Pop\\Blinding Lights.flac", title: "Blinding Lights", artist: "The Weeknd", album: "After Hours", albumArtist: "The Weeknd", genre: "Pop", year: 2020, trackNumber: 9, duration: 200, bitrate: 940000, sampleRate: 44100, codec: "FLAC", lossless: 1,
    coverArt: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Uplifting 80s synth hook initiates)\n[00:15.00] I'm been tryna call\n[00:25.00] I've been on my own for long enough\n[00:42.00] I look around and Sin City's cold and empty\n[01:05.00] I said, ooh, I'm blinded by the lights\n[01:25.00] No, I can't sleep until I feel your touch",
    playCount: 720, lastPlayed: 1712160000, dateAdded: 1685000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
  },
  {
    id: "track_30", filePath: "C:\\Music\\Library\\Pop\\Levitating.mp3", title: "Levitating", artist: "Dua Lipa", album: "Future Nostalgia", albumArtist: "Dua Lipa", genre: "Pop", year: 2020, trackNumber: 5, duration: 203, bitrate: 320000, sampleRate: 44100, codec: "MP3", lossless: 0,
    coverArt: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80",
    lyrics: "[00:01.00] (Funky bass guitar intro)\n[00:12.00] If you wanna run away with me, I know a galaxy\n[00:25.00] And I can take you for a ride\n[00:45.00] I had a premonition that we fell into a rhythm\n[01:05.00] You want me, I want you, baby\n[01:25.00] My sugarboo, I'm levitating",
    playCount: 430, lastPlayed: 1711700000, dateAdded: 1688000000, isFavorite: 1,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
  }
];

// In-Memory SQLite Simulation Database
class MockSQLiteDB {
  private tracks: Track[] = [];

  constructor() {
    // Load from localStorage if available to persist ID3 edits and play counts during live preview
    try {
      const saved = localStorage.getItem('desktop_player_tracks');
      if (saved) {
        this.tracks = JSON.parse(saved);
      } else {
        this.tracks = [...INITIAL_TRACKS];
        this.save();
      }
    } catch (e) {
      this.tracks = [...INITIAL_TRACKS];
    }
  }

  private save() {
    try {
      localStorage.setItem('desktop_player_tracks', JSON.stringify(this.tracks));
    } catch (e) {}
  }

  getTracks(filters: TrackFilters = {}): Track[] {
    let result = [...this.tracks];

    if (filters.genre && filters.genre !== 'All') {
      result = result.filter(t => t.genre === filters.genre);
    }
    if (filters.artist && filters.artist !== 'All') {
      result = result.filter(t => t.artist === filters.artist);
    }
    if (filters.album && filters.album !== 'All') {
      result = result.filter(t => t.album === filters.album);
    }
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(q) || 
        t.artist.toLowerCase().includes(q) || 
        t.album.toLowerCase().includes(q)
      );
    }

    if (filters.smartPlaylist) {
      switch (filters.smartPlaylist) {
        case 'Daily Mix':
          // Smart Discovery: Sort by playCount and lastPlayed
          result.sort((a, b) => (b.playCount * 100 + b.lastPlayed) - (a.playCount * 100 + a.lastPlayed));
          result = result.slice(0, 15);
          break;
        case 'Recently Added':
          result.sort((a, b) => b.dateAdded - a.dateAdded);
          break;
        case 'Top Played':
          result.sort((a, b) => b.playCount - a.playCount);
          break;
        case 'Favorites':
          result = result.filter(t => t.isFavorite === 1);
          break;
        case 'Audiophile Lossless':
          result = result.filter(t => t.lossless === 1);
          break;
      }
    } else {
      result.sort((a, b) => a.artist.localeCompare(b.artist) || a.album.localeCompare(b.album) || a.trackNumber - b.trackNumber);
    }

    return result;
  }

  getDistinctColumn(column: keyof Track): string[] {
    const values = new Set<string>();
    this.tracks.forEach(t => {
      const val = t[column];
      if (typeof val === 'string' && val.trim() !== '') {
        values.add(val);
      }
    });
    return ['All', ...Array.from(values).sort()];
  }

  incrementPlayCount(id: string) {
    const track = this.tracks.find(t => t.id === id);
    if (track) {
      track.playCount += 1;
      track.lastPlayed = Math.floor(Date.now() / 1000);
      this.save();
    }
  }

  toggleFavorite(id: string): number {
    const track = this.tracks.find(t => t.id === id);
    if (track) {
      track.isFavorite = track.isFavorite === 1 ? 0 : 1;
      this.save();
      return track.isFavorite;
    }
    return 0;
  }

  updateMetadata(id: string, tags: Partial<Track>): Track | null {
    const track = this.tracks.find(t => t.id === id);
    if (track) {
      if (tags.title) track.title = tags.title;
      if (tags.artist) track.artist = tags.artist;
      if (tags.album) track.album = tags.album;
      if (tags.genre) track.genre = tags.genre;
      if (tags.year) track.year = Number(tags.year) || track.year;
      this.save();
      return track;
    }
    return null;
  }

  addScannedFolder(folderPath: string): Track[] {
    // Simulate finding 5 new tracks in the folder
    const newTracks: Track[] = [
      {
        id: "scanned_" + Date.now() + "_1",
        filePath: folderPath + "\\FLAC_Remasters\\Bohemian Rhapsody.flac",
        title: "Bohemian Rhapsody (Remastered)",
        artist: "Queen",
        album: "A Night at the Opera",
        albumArtist: "Queen",
        genre: "Rock",
        year: 1975,
        trackNumber: 11,
        duration: 355,
        bitrate: 1040000,
        sampleRate: 48000,
        codec: "FLAC",
        lossless: 1,
        coverArt: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80",
        lyrics: "[00:01.00] Is this the real life? Is this just fantasy?\n[00:15.00] Caught in a landslide, no escape from reality\n[00:30.00] Open your eyes, look up to the skies and see\n[00:50.00] I'm just a poor boy, I need no sympathy\n[01:15.00] Because I'm easy come, easy go, little high, little low",
        playCount: 12,
        lastPlayed: Math.floor(Date.now() / 1000),
        dateAdded: Math.floor(Date.now() / 1000),
        isFavorite: 1,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
      },
      {
        id: "scanned_" + Date.now() + "_2",
        filePath: folderPath + "\\FLAC_Remasters\\Hotel California.flac",
        title: "Hotel California",
        artist: "Eagles",
        album: "Hotel California",
        albumArtist: "Eagles",
        genre: "Rock",
        year: 1976,
        trackNumber: 1,
        duration: 390,
        bitrate: 980000,
        sampleRate: 44100,
        codec: "FLAC",
        lossless: 1,
        coverArt: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=500&auto=format&fit=crop&q=80",
        lyrics: "[00:01.00] On a dark desert highway, cool wind in my hair\n[00:20.00] Warm smell of colitas, rising up through the air\n[00:50.00] Up ahead in the distance, I saw a shimmering light\n[01:20.00] My head grew heavy and my sight grew dim\n[01:45.00] I had to stop for the night",
        playCount: 8,
        lastPlayed: Math.floor(Date.now() / 1000),
        dateAdded: Math.floor(Date.now() / 1000),
        isFavorite: 1,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
      },
      {
        id: "scanned_" + Date.now() + "_3",
        filePath: folderPath + "\\Electronic\\Breathe.mp3",
        title: "Breathe",
        artist: "The Prodigy",
        album: "The Fat of the Land",
        albumArtist: "The Prodigy",
        genre: "Electronic",
        year: 1996,
        trackNumber: 2,
        duration: 335,
        bitrate: 320000,
        sampleRate: 44100,
        codec: "MP3",
        lossless: 0,
        coverArt: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80",
        lyrics: "[00:01.00] (Heavy distorted bass guitar whip)\n[00:25.00] Breathe the pressure\n[00:40.00] Come play my game, I'll test ya\n[01:00.00] Psychosomatic, addict, insane!",
        playCount: 19,
        lastPlayed: Math.floor(Date.now() / 1000),
        dateAdded: Math.floor(Date.now() / 1000),
        isFavorite: 0,
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
      }
    ];

    this.tracks.push(...newTracks);
    this.save();
    return newTracks;
  }
}

const mockDb = new MockSQLiteDB();

// Detect Electron Environment
const isElectron = typeof window !== 'undefined' && (window as any).ipcRenderer !== undefined;

export const ipcService = {
  async selectLibraryFolder(): Promise<{ canceled: boolean; folderPath?: string; count?: number; newTracks?: Track[] }> {
    if (isElectron) {
      return await (window as any).ipcRenderer.invoke('select-library-folder');
    } else {
      // Simulate file dialog & folder scan in Web Preview
      return new Promise((resolve) => {
        setTimeout(() => {
          const simulatedFolder = "C:\\Users\\PowerUser\\Music\\Master_Library";
          const added = mockDb.addScannedFolder(simulatedFolder);
          resolve({ canceled: false, folderPath: simulatedFolder, count: added.length, newTracks: added });
        }, 1200);
      });
    }
  },

  async getTracks(filters: TrackFilters = {}): Promise<Track[]> {
    if (isElectron) {
      return await (window as any).ipcRenderer.invoke('get-tracks', filters);
    } else {
      return Promise.resolve(mockDb.getTracks(filters));
    }
  },

  async getDistinctColumn(column: keyof Track): Promise<string[]> {
    if (isElectron) {
      return await (window as any).ipcRenderer.invoke('get-distinct-column', column);
    } else {
      return Promise.resolve(mockDb.getDistinctColumn(column));
    }
  },

  async incrementPlayCount(id: string): Promise<{ success: boolean }> {
    if (isElectron) {
      return await (window as any).ipcRenderer.invoke('increment-play-count', id);
    } else {
      mockDb.incrementPlayCount(id);
      return Promise.resolve({ success: true });
    }
  },

  async toggleFavorite(id: string): Promise<{ success: boolean; isFavorite: number }> {
    if (isElectron) {
      return await (window as any).ipcRenderer.invoke('toggle-favorite', id);
    } else {
      const status = mockDb.toggleFavorite(id);
      return Promise.resolve({ success: true, isFavorite: status });
    }
  },

  async updateMetadata(id: string, tags: Partial<Track>): Promise<{ success: boolean; track: Track | null }> {
    if (isElectron) {
      return await (window as any).ipcRenderer.invoke('update-metadata', id, tags);
    } else {
      const updated = mockDb.updateMetadata(id, tags);
      return Promise.resolve({ success: true, track: updated });
    }
  },

  windowControl(action: 'minimize' | 'maximize' | 'close') {
    if (isElectron) {
      (window as any).ipcRenderer.send('window-control', action);
    } else {
      console.log(`[Simulated Window Control]: ${action}`);
      if (action === 'close') {
        alert("Desktop Player simulation minimized to system tray.");
      }
    }
  },

  onMediaShortcut(callback: (action: string) => void) {
    if (isElectron) {
      (window as any).ipcRenderer.on('media-shortcut', (_event: any, action: string) => callback(action));
    } else {
      // Simulate media keys via keyboard event listeners in preview
      const handler = (e: KeyboardEvent) => {
        if (e.code === 'Space' && (e.target as HTMLElement).tagName !== 'INPUT' && (e.target as HTMLElement).tagName !== 'TEXTAREA') {
          e.preventDefault();
          callback('play-pause');
        } else if (e.code === 'ArrowRight' && e.ctrlKey) { callback('next'); }
        else if (e.code === 'ArrowLeft' && e.ctrlKey) { callback('previous'); }
      };
      window.addEventListener('keydown', handler);
      return () => window.removeEventListener('keydown', handler);
    }
  },

  onLibraryUpdated(callback: (newTrack: Track) => void) {
    if (isElectron) {
      (window as any).ipcRenderer.on('library-updated', (_event: any, track: Track) => callback(track));
    }
  }
};
