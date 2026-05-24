import React, { useState, useEffect, useRef } from 'react';
import { 
  Bird, 
  MapPin, 
  Camera, 
  Mic, 
  User, 
  Star, 
  CheckCircle, 
  ChevronRight, 
  Play, 
  Plus, 
  Search, 
  BookOpen, 
  Code, 
  Settings, 
  Map as MapIcon, 
  Layers, 
  Navigation, 
  Activity, 
  Globe, 
  Maximize2, 
  UploadCloud, 
  RotateCcw,
  Volume2,
  Trash2,
  Info
} from 'lucide-react';

// ==========================================
// MOCK DATA & CORE CONFIGURATION
// ==========================================
const INITIAL_BIRDS = [
  {
    id: 'cardinal',
    commonName: 'Northern Cardinal',
    scientificName: 'Cardinalis cardinalis',
    status: 'Common',
    description: 'A brilliant red songbird with a distinctive crest and black face mask. Widely found in woodlands, gardens, and shrubby areas.',
    habitat: 'Woodlands, residential gardens',
    callDescription: 'Clear, sweet whistle sweeps sounding like "cheer-cheer-cheer" or "birdie-birdie-birdie".',
    defaultImage: 'https://images.unsplash.com/photo-1551085254-e96b210db58a?auto=format&fit=crop&w=600&q=80',
    customImage: null,
    starred: true,
    spotted: true,
    color: 'rgb(239, 68, 68)',
    zoneCoords: [ { x: 30, y: 40, r: 80 }, { x: 70, y: 65, r: 120 } ]
  },
  {
    id: 'robin',
    commonName: 'American Robin',
    scientificName: 'Turdus migratorius',
    status: 'Very Common',
    description: 'A cheerful, rusty-breasted songbird often seen bouncing across lawns looking for worms. Known as a harbinger of spring.',
    habitat: 'Lawns, parks, open woodlands',
    callDescription: 'A cheery, rising-and-falling carol of rich, liquid warbles.',
    defaultImage: 'https://images.unsplash.com/photo-1470114716159-e9770171b241?auto=format&fit=crop&w=600&q=80',
    customImage: null,
    starred: false,
    spotted: true,
    color: 'rgb(249, 115, 22)',
    zoneCoords: [ { x: 45, y: 30, r: 90 }, { x: 20, y: 80, r: 60 } ]
  },
  {
    id: 'bluejay',
    commonName: 'Blue Jay',
    scientificName: 'Cyanocitta cristata',
    status: 'Common',
    description: 'An intelligent, noisy blue crested bird with complex social structures. Known for mimicking hawk calls and guarding feeders.',
    habitat: 'Oak forests, edge habitats, suburban parks',
    callDescription: 'Loud, harsh screams, often sounding like a loud rusty pump handle or "jeer-jeer".',
    defaultImage: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=600&q=80',
    customImage: null,
    starred: true,
    spotted: false,
    color: 'rgb(59, 130, 246)',
    zoneCoords: [ { x: 60, y: 25, r: 70 }, { x: 80, y: 40, r: 80 } ]
  },
  {
    id: 'baldeagle',
    commonName: 'Bald Eagle',
    scientificName: 'Haliaeetus leucocephalus',
    status: 'Uncommon',
    description: 'A majestic, white-headed bird of prey with a massive wingspan. Famously recovers from historic population declines.',
    habitat: 'Near large open lakes, rivers, coastal regions',
    callDescription: 'Surprisingly weak and high-pitched squeals, whistles, and chatter.',
    defaultImage: 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&w=600&q=80',
    customImage: null,
    starred: false,
    spotted: false,
    color: 'rgb(234, 179, 8)',
    zoneCoords: [ { x: 50, y: 55, r: 150 } ]
  },
  {
    id: 'mourningdove',
    commonName: 'Mourning Dove',
    scientificName: 'Zenaida macroura',
    status: 'Abundant',
    description: 'A slender, gentle-looking greyish-brown bird famous for its soulful cooing and whistling wingbeats during takeoff.',
    habitat: 'Open country, fields, urban backyards',
    callDescription: 'A melancholy, soft "coo-oo, coo, coo, coo" often mistaken for an owl.',
    defaultImage: 'https://images.unsplash.com/photo-1506220926022-cc5c17ab7fea?auto=format&fit=crop&w=600&q=80',
    customImage: null,
    starred: false,
    spotted: false,
    color: 'rgb(168, 162, 158)',
    zoneCoords: [ { x: 15, y: 15, r: 100 }, { x: 85, y: 85, r: 110 } ]
  }
];

const INITIAL_SIGHTINGS = [
  { id: 1, birdId: 'cardinal', lat: 35.421, lon: -120.742, date: 'May 12, 2026', user: 'SkyWatcher', x: 35, y: 48 },
  { id: 2, birdId: 'robin', lat: 35.425, lon: -120.738, date: 'May 14, 2026', user: 'NatureGal', x: 55, y: 32 },
  { id: 3, birdId: 'bluejay', lat: 35.419, lon: -120.749, date: 'May 15, 2026', user: 'BirdFinder_99', x: 22, y: 68 },
  { id: 4, birdId: 'cardinal', lat: 35.428, lon: -120.745, date: 'May 16, 2026', user: 'EcoAmigo', x: 68, y: 72 }
];

export default function App() {
  const [birds, setBirds] = useState(INITIAL_BIRDS);
  const [sightings, setSightings] = useState(INITIAL_SIGHTINGS);
  const [activeTab, setActiveTab] = useState('home'); // home, map, identify, account
  const [selectedBird, setSelectedBird] = useState(null);
  const [devSpecTab, setDevSpecTab] = useState('architecture'); // architecture, database, api-integration
  const [customPhotoInput, setCustomPhotoInput] = useState('');
  const [showPhotoModal, setShowPhotoModal] = useState(null); // birdId
  
  // Audio Simulator State
  const [playingAudioId, setPlayingAudioId] = useState(null);
  const audioTimeoutRef = useRef(null);

  // Map Controls State
  const [showZones, setShowZones] = useState(true);
  const [showPins, setShowPins] = useState(true);
  const [mapSightingFilter, setMapSightingFilter] = useState('all');
  const [mapClickMode, setMapClickMode] = useState(false);
  const [selectedMapPin, setSelectedMapPin] = useState(null);
  
  // Interactive Sighting Pin Creation Dialog
  const [showAddPinDialog, setShowAddPinDialog] = useState(null); // {x, y} coordinates
  const [newPinBirdId, setNewPinBirdId] = useState('cardinal');
  
  // Identification Widget State
  const [identifyMode, setIdentifyMode] = useState('audio'); // audio, camera
  const [isRecording, setIsRecording] = useState(false);
  const [recordingProgress, setRecordingProgress] = useState(0);
  const [audioResult, setAudioResult] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [cameraImageSelected, setCameraImageSelected] = useState(null);
  const [cameraResult, setCameraResult] = useState(null);

  // Clean up audio simulation on unmount
  useEffect(() => {
    return () => {
      if (audioTimeoutRef.current) clearTimeout(audioTimeoutRef.current);
    };
  }, []);

  // Custom synth bird call player (Synthesized via Web Audio API)
  const playSynthBirdCall = (birdId) => {
    if (playingAudioId) {
      setPlayingAudioId(null);
      if (audioTimeoutRef.current) clearTimeout(audioTimeoutRef.current);
      return;
    }

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      
      const ctx = new AudioContext();
      const now = ctx.currentTime;
      setPlayingAudioId(birdId);

      if (birdId === 'cardinal') {
        // High-pitched sweeping whistle sequence
        const sweep = (startDelay) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(1800, now + startDelay);
          osc.frequency.exponentialRampToValueAtTime(3200, now + startDelay + 0.15);
          gain.gain.setValueAtTime(0.001, now + startDelay);
          gain.gain.exponentialRampToValueAtTime(0.2, now + startDelay + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, now + startDelay + 0.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + startDelay);
          osc.stop(now + startDelay + 0.2);
        };
        [0, 0.25, 0.5, 0.75].forEach(t => sweep(t));
        audioTimeoutRef.current = setTimeout(() => setPlayingAudioId(null), 1000);

      } else if (birdId === 'robin') {
        // Cheery warble carol
        const chirp = (freq, start, duration) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(2200, now + start);
          osc.frequency.linearRampToValueAtTime(freq, now + start + duration * 0.5);
          osc.frequency.linearRampToValueAtTime(1800, now + start + duration);
          gain.gain.setValueAtTime(0.001, now + start);
          gain.gain.linearRampToValueAtTime(0.15, now + start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + start);
          osc.stop(now + start + duration);
        };
        chirp(2600, 0, 0.12);
        chirp(2300, 0.18, 0.10);
        chirp(2800, 0.32, 0.15);
        chirp(2500, 0.50, 0.12);
        audioTimeoutRef.current = setTimeout(() => setPlayingAudioId(null), 800);

      } else if (birdId === 'bluejay') {
        // Harsh screech/jeer call
        const screech = (start) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(1200, now + start);
          osc.frequency.linearRampToValueAtTime(900, now + start + 0.2);
          gain.gain.setValueAtTime(0.001, now + start);
          gain.gain.linearRampToValueAtTime(0.06, now + start + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, now + start + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + start);
          osc.stop(now + start + 0.25);
        };
        screech(0);
        screech(0.3);
        audioTimeoutRef.current = setTimeout(() => setPlayingAudioId(null), 650);

      } else if (birdId === 'baldeagle') {
        // High squeaks
        const squeak = (start) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(3200, now + start);
          osc.frequency.exponentialRampToValueAtTime(2200, now + start + 0.18);
          gain.gain.setValueAtTime(0.001, now + start);
          gain.gain.linearRampToValueAtTime(0.12, now + start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + start + 0.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + start);
          osc.stop(now + start + 0.2);
        };
        squeak(0);
        squeak(0.18);
        squeak(0.36);
        audioTimeoutRef.current = setTimeout(() => setPlayingAudioId(null), 600);

      } else {
        // Mourning Dove - low cooing (sinewave)
        const coo = (start, duration, isUp) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(380, now + start);
          if (isUp) {
            osc.frequency.linearRampToValueAtTime(430, now + start + duration * 0.4);
            osc.frequency.linearRampToValueAtTime(380, now + start + duration);
          } else {
            osc.frequency.setValueAtTime(360, now + start);
          }
          gain.gain.setValueAtTime(0.001, now + start);
          gain.gain.linearRampToValueAtTime(0.3, now + start + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + start);
          osc.stop(now + start + duration);
        };
        coo(0, 0.25, true);  // coo-oo
        coo(0.35, 0.2, false); // coo
        coo(0.60, 0.2, false); // coo
        coo(0.85, 0.2, false); // coo
        audioTimeoutRef.current = setTimeout(() => setPlayingAudioId(null), 1200);
      }
    } catch (e) {
      console.warn("AudioContext not supported on this browser context", e);
      setPlayingAudioId(birdId);
      audioTimeoutRef.current = setTimeout(() => setPlayingAudioId(null), 1200);
    }
  };

  // Toggle Spotted
  const toggleSpotted = (id) => {
    setBirds(birds.map(b => b.id === id ? { ...b, spotted: !b.spotted } : b));
  };

  // Toggle Starred
  const toggleStarred = (id) => {
    setBirds(birds.map(b => b.id === id ? { ...b, starred: !b.starred } : b));
  };

  // Save Custom Photo
  const handleSavePhoto = (id) => {
    setBirds(birds.map(b => b.id === id ? { ...b, customImage: customPhotoInput || null } : b));
    setShowPhotoModal(null);
    setCustomPhotoInput('');
  };

  // Simulate Map Sighting Pin Drop
  const handleMapClick = (e) => {
    if (!mapClickMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setShowAddPinDialog({ x, y });
    setMapClickMode(false);
  };

  const handleSaveNewPin = () => {
    if (!showAddPinDialog) return;
    const newPin = {
      id: Date.now(),
      birdId: newPinBirdId,
      lat: (35.42 + (showAddPinDialog.y - 50) * 0.0005).toFixed(4),
      lon: (-120.74 + (showAddPinDialog.x - 50) * 0.0005).toFixed(4),
      date: 'Today',
      user: 'You (Demo)',
      x: showAddPinDialog.x,
      y: showAddPinDialog.y
    };
    
    setSightings([...sightings, newPin]);
    // Auto mark spotted as true when user drops a pin!
    setBirds(birds.map(b => b.id === newPinBirdId ? { ...b, spotted: true } : b));
    setShowAddPinDialog(null);
  };

  // Run Simulated Audio Recognition (Mocking BirdNET API)
  const runAudioIdentification = () => {
    if (isRecording) return;
    setIsRecording(true);
    setAudioResult(null);
    setRecordingProgress(0);

    const interval = setInterval(() => {
      setRecordingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRecording(false);
          // Simulate analysis success
          const randomBird = birds[Math.floor(Math.random() * birds.length)];
          setAudioResult({
            success: true,
            prediction: randomBird,
            confidence: (Math.random() * 0.25 + 0.75).toFixed(2),
            timestamp: new Date().toLocaleTimeString(),
            alternatives: birds
              .filter(b => b.id !== randomBird.id)
              .slice(0, 2)
              .map(b => ({ bird: b, confidence: (Math.random() * 0.3 + 0.1).toFixed(2) }))
          });
          return 100;
        }
        return prev + 10;
      });
    }, 250);
  };

  // Run Simulated Image Recognition (Mocking Google Cloud Vision API)
  const runImageIdentification = (presetBird) => {
    setIsCapturing(true);
    setCameraResult(null);
    setCameraImageSelected(presetBird.defaultImage);

    setTimeout(() => {
      setIsCapturing(false);
      setCameraResult({
        success: true,
        prediction: presetBird,
        confidence: (Math.random() * 0.20 + 0.80).toFixed(2),
        labels: [presetBird.commonName, 'Bird', 'Beak', 'Wildlife', 'Perching Bird', 'Feather']
      });
    }, 1500);
  };

  // Gather stats
  const totalSpottedCount = birds.filter(b => b.spotted).length;
  const totalStarredCount = birds.filter(b => b.starred).length;
  const spottedAndStarred = birds.filter(b => b.spotted || b.starred);

  return (
    <div className="flex flex-col xl:flex-row min-h-screen bg-slate-950 text-slate-100 font-sans">
      
      {/* LEFT PANEL: TECHNICAL ARCHITECTURE & DEVELOPMENT SPECIFICATION */}
      <div className="flex-1 p-6 lg:p-8 xl:max-w-3xl border-b xl:border-b-0 xl:border-r border-slate-800 bg-slate-900/40 overflow-y-auto max-h-[800px] xl:max-h-screen">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <Code size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Bird Expo Spec Docs</h1>
            <p className="text-xs text-slate-400 font-mono">React Native & Expo Go Architecture Blueprint</p>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex space-x-1 p-1 bg-slate-950 rounded-lg border border-slate-800 mb-6">
          <button 
            onClick={() => setDevSpecTab('architecture')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2.5 text-xs font-semibold rounded-md transition-all ${devSpecTab === 'architecture' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <BookOpen size={14} />
            <span>App Blueprint</span>
          </button>
          <button 
            onClick={() => setDevSpecTab('database')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2.5 text-xs font-semibold rounded-md transition-all ${devSpecTab === 'database' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <Layers size={14} />
            <span>Data Models</span>
          </button>
          <button 
            onClick={() => setDevSpecTab('api-integration')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2.5 text-xs font-semibold rounded-md transition-all ${devSpecTab === 'api-integration' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <Globe size={14} />
            <span>API Wireframes</span>
          </button>
        </div>

        {/* SPECIFICATION CONTENT WRAPPER */}
        <div className="space-y-6">
          
          {/* ARCHITECTURE SUMMARY */}
          {devSpecTab === 'architecture' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-3">Project Architecture Overview</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  <strong>Bird Expo</strong> is fully designed for compilation on <strong>Expo Go</strong> using a Managed Workflow. To provide high-precision machine learning features without imposing significant payload or battery drain issues on client handsets, the application utilizes cloud delegation.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-850">
                    <span className="text-slate-400 block mb-1">UI Engine</span>
                    <strong className="text-white">React Native Paper + Tailwind</strong>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-850">
                    <span className="text-slate-400 block mb-1">State Engine</span>
                    <strong className="text-white">React Context API (Global App State)</strong>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-850">
                    <span className="text-slate-400 block mb-1">Offline Caching</span>
                    <strong className="text-white">AsyncStorage / SecureStore</strong>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-850">
                    <span className="text-slate-400 block mb-1">Mapping Engine</span>
                    <strong className="text-white">react-native-maps (Native Maps)</strong>
                  </div>
                </div>
              </div>

              {/* DIRECTORY STRUCTURE */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-sm font-bold text-slate-200 mb-3">Suggested Expo File Directory Tree</h3>
                <pre className="text-xs text-emerald-300 font-mono bg-slate-950 p-4 rounded-lg overflow-x-auto leading-relaxed border border-slate-850">
{`bird-expo/
├── App.js                 # App entry point & Context Provider
├── app.json               # Expo config (Camera/Audio permission keys)
├── package.json           # Expo SDK dependencies
├── src/
│   ├── components/
│   │   ├── BirdCard.js     # Home screen bird item with custom image
│   │   ├── AudioWave.js    # Recording interface indicator
│   │   └── SightMap.js     # React Native Maps implementation
│   ├── hooks/
│   │   ├── useAudio.js     # Wrap Expo-AV recording triggers
│   │   └── useLocation.js  # Geo-location tracking pipeline
│   ├── screens/
│   │   ├── HomeScreen.js   # Main feed of birds & mini map
│   │   ├── MapScreen.js    # Sighting & range interactive maps
│   │   ├── DetailScreen.js # Playback, facts, range polygon display
│   │   └── IdentifyScreen.js # Sound/Photo multipart upload wizard
│   └── services/
│       ├── birdnetApi.js   # Server integration to BirdNET API
│       └── visionApi.js    # Server integration to Google Cloud Vision`}
                </pre>
              </div>

              {/* INTEGRATED SDK LIBS */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                <h3 className="text-sm font-bold text-slate-200">Required Expo Libraries</h3>
                
                <div className="flex items-start space-x-3 p-3 bg-slate-950 rounded-lg">
                  <div className="bg-emerald-500/10 p-2 text-emerald-400 rounded-md mt-0.5">
                    <Mic size={16} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-slate-200">expo-av (Audio Recording & Playback)</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Enables high-fidelity recording (PCM/M4A) required by BirdNET audio classification pipelines, and powers local synthesized/recorded playback.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-slate-950 rounded-lg">
                  <div className="bg-emerald-500/10 p-2 text-emerald-400 rounded-md mt-0.5">
                    <MapIcon size={16} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-slate-200">react-native-maps (Native Maps UI)</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Integrates Apple Maps (iOS) or Google Maps (Android) to render interactive sightings, user map pins, and geo-fenced likelihood zones dynamically.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-slate-950 rounded-lg">
                  <div className="bg-emerald-500/10 p-2 text-emerald-400 rounded-md mt-0.5">
                    <Camera size={16} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-slate-200">expo-image-picker & expo-camera</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Captures high-resolution bird photography directly from the viewfinder or extracts images from the local camera roll for GCV API upload.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DATABASE AND MODELS */}
          {devSpecTab === 'database' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-3">Core Sighting Database Schema</h3>
                <p className="text-xs text-slate-300 mb-4">
                  To persist user-created pins, starred birds, and photo overrides, use local device storage. Below is the proposed JSON schema for synchronization with a future cloud backend:
                </p>
                <pre className="text-xs text-cyan-300 font-mono bg-slate-950 p-4 rounded-lg overflow-x-auto border border-slate-850">
{`// Bird Record Scheme (Offline Metadata Storage)
interface Bird {
  id: string;            // System slug (e.g. "cardinal")
  commonName: string;    // Human-readable standard name
  scientificName: string;// Taxonomic designation
  starred: boolean;      // Starred by user
  spotted: boolean;      // Spotted flag (auto-true on sighting)
  customImageUri: string; // FilePath to local photo override (Null = standard)
}

// Sighting Pin Scheme
interface Sighting {
  id: string;            // Auto-UUID
  birdId: string;        // Foreign key to Bird schema
  latitude: number;      // Exact coordinates of sighting
  longitude: number;     // Exact coordinates of sighting
  timestamp: string;     // Date-time localized ISO string
  userId: string;        // Discoverer ID (for global pin map)
  notes: string;         // Optional sighting annotations
}`}
                </pre>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="text-sm font-bold text-slate-200 mb-2">How Custom Photo Replacement Works</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  When a user snaps or uploads a custom photo of a popular bird:
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2 text-xs text-slate-400">
                  <li>Your Expo UI triggers `expo-image-picker` to select an image from the user's gallery.</li>
                  <li>The app copies the image file from the temporary cache directory to the app's document directory (`FileSystem.documentDirectory`) for permanent storage.</li>
                  <li>The local SQLite database or `AsyncStorage` updates `customImageUri` with the stable local filepath.</li>
                  <li>The React UI dynamically checks <code className="text-slate-300">{"bird.customImageUri ? {uri: bird.customImageUri} : defaultAsset"}</code> to render the correct thumbnail.</li>
                </ol>
              </div>
            </div>
          )}

          {/* API INTEGRATION ARCHITECTURE */}
          {devSpecTab === 'api-integration' && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* BIRDNET API WIRING */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                  <Mic size={18} />
                  <h3 className="text-sm font-bold">BirdNET-Go REST API Wiring</h3>
                </div>
                <p className="text-xs text-slate-300 mb-4">
                  Once your backend is running BirdNET-Go in Docker, your React Native client triggers a Multipart form upload.
                </p>
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 font-mono text-xs text-slate-300 space-y-3">
                  <div>
                    <span className="text-emerald-400 font-bold font-mono">POST</span>
                    <span className="text-slate-200 font-mono"> /api/v2/analyze</span>
                  </div>
                  <hr className="border-slate-800" />
                  <div>
                    <span className="text-slate-400 block mb-1">Header Configuration:</span>
                    <code className="text-indigo-400">"Content-Type": "multipart/form-data"</code>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-1">Payload Fields:</span>
                    <ul className="list-disc pl-5 space-y-1 text-slate-300">
                      <li><strong className="text-white">audio</strong>: File Binary (PCM/M4A/WAV)</li>
                      <li><strong className="text-white">lat</strong>: Float (optional, narrows search to regional birds)</li>
                      <li><strong className="text-white">lon</strong>: Float (optional)</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* GOOGLE VISION API WIRING */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center space-x-2 text-cyan-400 mb-2">
                  <Camera size={18} />
                  <h3 className="text-sm font-bold">Google Cloud Vision API Integration</h3>
                </div>
                <p className="text-xs text-slate-300 mb-4">
                  For photo analysis, send the base64-encoded image directly to Google's standard visual analysis suite.
                </p>
                <pre className="text-xs text-cyan-300 font-mono bg-slate-950 p-4 rounded-lg overflow-x-auto border border-slate-850">
{`// API Request Body Structure
{
  "requests": [
    {
      "image": {
        "content": "BASE64_ENCODED_IMAGE_STRING"
      },
      "features": [
        {
          "type": "LABEL_DETECTION",
          "maxResults": 10
        },
        {
          "type": "WEB_DETECTION",
          "maxResults": 5
        }
      ]
    }
  ]
}`}
                </pre>
                <div className="mt-4 p-3 bg-slate-950 rounded-lg border border-slate-850 text-xs text-slate-400 leading-relaxed">
                  💡 <strong>Tip:</strong> In a production environment, never call Google's API directly from the mobile app because it would expose your billing key in the client binary. Instead, upload the photo to your own lightweight backend server, and have that backend forward the request to Google.
                </div>
              </div>

            </div>
          )}

        </div>

        {/* BOTTOM ACCENT: TECH STACK BADGES */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap gap-2 text-[10px] font-mono text-slate-400">
          <span className="px-2 py-1 bg-slate-950 rounded border border-slate-800">Expo SDK v51.x</span>
          <span className="px-2 py-1 bg-slate-950 rounded border border-slate-800">React Native 0.74+</span>
          <span className="px-2 py-1 bg-slate-950 rounded border border-slate-800">Tailwind CSS (NativeWind)</span>
          <span className="px-2 py-1 bg-slate-950 rounded border border-slate-800">Dockerized BirdNET-Go</span>
          <span className="px-2 py-1 bg-slate-950 rounded border border-slate-800">Google Cloud API V1</span>
        </div>
      </div>

      {/* RIGHT PANEL: INTERACTIVE MOBILE EMBEDDED DEMO */}
      <div className="flex-1 p-6 lg:p-8 flex flex-col items-center justify-center bg-slate-950 overflow-y-auto">
        
        {/* Toggle to help understand that this is a simulated phone */}
        <div className="text-center mb-6">
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-semibold tracking-wider uppercase border border-emerald-500/20 inline-block mb-2">
            Live Preview App Sandbox
          </span>
          <p className="text-sm text-slate-400">
            Interact with the Bird Expo mobile app simulation. All features below are functional!
          </p>
        </div>

        {/* SMARTPHONE COMPONENT VIEWPORT CONTAINER */}
        <div className="relative w-full max-w-[375px] h-[780px] bg-slate-900 rounded-[48px] border-[12px] border-slate-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col">
          
          {/* Hardware Camera Notch Accent */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-5 bg-slate-800 rounded-b-2xl z-50 flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-slate-900 rounded-full mr-2"></div>
            <div className="w-8 h-1 bg-slate-900 rounded-full"></div>
          </div>

          {/* APP HEADER */}
          <div className="bg-slate-900 pt-8 pb-3 px-4 border-b border-slate-800 flex justify-between items-center z-40">
            <div className="flex items-center space-x-2">
              <div className="bg-emerald-600 p-1.5 rounded-lg text-white">
                <Bird size={16} />
              </div>
              <span className="font-bold text-sm tracking-tight text-white">Bird Expo</span>
            </div>
            {/* Quick Sighting Counter Widget */}
            <div className="flex items-center space-x-1 bg-slate-950 px-2 py-0.5 rounded-full border border-slate-800">
              <CheckCircle size={10} className="text-emerald-400" />
              <span className="text-[10px] text-slate-300 font-bold font-mono">{totalSpottedCount}</span>
            </div>
          </div>

          {/* MAIN APP SCREENS CONTENT GATE */}
          <div className="flex-1 overflow-y-auto bg-slate-950 p-3 pb-20 relative">
            
            {/* SCREEN A: HOME / DISCOVERY SCREEN */}
            {activeTab === 'home' && !selectedBird && (
              <div className="space-y-5 animate-fadeIn">
                
                {/* Search Bar Block */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <Search size={14} />
                  </span>
                  <input 
                    type="text" 
                    placeholder="Search standard and spotted birds..." 
                    className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs placeholder-slate-500 text-slate-200 outline-none focus:border-emerald-500 transition-all"
                    disabled
                  />
                </div>

                {/* MINI MAP INTEGRATION */}
                <div className="bg-slate-900 rounded-xl p-3 border border-slate-800">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center space-x-1.5">
                      <MapIcon size={14} className="text-emerald-400" />
                      <span className="text-xs font-bold text-slate-200">Sighting Map Near You</span>
                    </div>
                    <button 
                      onClick={() => setActiveTab('map')}
                      className="text-[10px] text-emerald-400 font-bold hover:underline flex items-center space-x-0.5"
                    >
                      <span>Expand</span>
                      <Maximize2 size={8} />
                    </button>
                  </div>
                  
                  {/* Style/Render Map Mini Preview */}
                  <div className="relative h-24 bg-emerald-950/20 border border-slate-800 rounded-lg overflow-hidden flex items-center justify-center">
                    {/* Tiny styled green grid coordinates to look like real map */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    {/* Interactive Sighting Map Nodes */}
                    <div className="absolute inset-0">
                      {sightings.map(s => {
                        const targetBird = birds.find(b => b.id === s.birdId);
                        return (
                          <div 
                            key={s.id} 
                            className="absolute w-2 h-2 rounded-full border border-white animate-pulse" 
                            style={{ 
                              left: `${s.x}%`, 
                              top: `${s.y}%`, 
                              backgroundColor: targetBird ? targetBird.color : 'white' 
                            }}
                          />
                        );
                      })}
                    </div>
                    <div className="absolute bottom-2 left-2 bg-slate-900/90 border border-slate-800 px-2 py-0.5 rounded-full text-[8px] text-slate-300 font-bold flex items-center space-x-1">
                      <MapPin size={8} className="text-red-400" />
                      <span>{sightings.length} Pins Plotted</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">Tap to open full GPS view</span>
                  </div>
                </div>

                {/* SPOTTED AND STARRED DYNAMIC QUICK SECTION */}
                {spottedAndStarred.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
                      <span>My Sightings & Stars</span>
                      <span className="text-[10px] text-slate-500 normal-case">{spottedAndStarred.length} species</span>
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {spottedAndStarred.map(bird => (
                        <div 
                          key={bird.id}
                          className="bg-slate-900 border border-slate-800/80 rounded-xl p-2 relative hover:border-slate-750 transition-all flex flex-col justify-between"
                        >
                          <div className="absolute top-2 right-2 flex space-x-1 z-10">
                            {bird.starred && <Star size={10} className="fill-yellow-400 text-yellow-400" />}
                            {bird.spotted && <CheckCircle size={10} className="fill-emerald-500 text-slate-950" />}
                          </div>
                          <div 
                            onClick={() => setSelectedBird(bird)}
                            className="cursor-pointer"
                          >
                            <img 
                              src={bird.customImage || bird.defaultImage} 
                              alt={bird.commonName} 
                              className="w-full h-16 object-cover rounded-lg mb-1.5"
                              onError={(e) => { e.target.src = bird.defaultImage; }}
                            />
                            <h4 className="text-[11px] font-bold text-slate-200 line-clamp-1">{bird.commonName}</h4>
                            <p className="text-[9px] text-slate-400 italic line-clamp-1">{bird.scientificName}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* POPULAR BIRDS SECTION */}
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                    Popular Wildlife Species
                  </h3>
                  <div className="space-y-2">
                    {birds.map(bird => (
                      <div 
                        key={bird.id}
                        className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 flex items-center justify-between hover:border-slate-750 transition-all"
                      >
                        <div 
                          className="flex items-center space-x-3 flex-1 cursor-pointer"
                          onClick={() => setSelectedBird(bird)}
                        >
                          <div className="relative">
                            <img 
                              src={bird.customImage || bird.defaultImage} 
                              alt={bird.commonName} 
                              className="w-12 h-12 object-cover rounded-lg"
                              onError={(e) => { e.target.src = bird.defaultImage; }}
                            />
                            {/* Overlay tag if custom image */}
                            {bird.customImage && (
                              <div className="absolute -bottom-1 -left-1 bg-emerald-500 text-[8px] text-white px-1 rounded font-bold">
                                Custom
                              </div>
                            )}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-200">{bird.commonName}</h4>
                            <p className="text-[10px] text-slate-400 italic font-mono">{bird.scientificName}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className="text-[9px] bg-slate-950 text-slate-400 px-1.5 py-0.5 rounded font-bold">
                                {bird.status}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Interactive Action Icons */}
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => toggleStarred(bird.id)}
                            className={`p-1.5 rounded-lg border transition-all ${bird.starred ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400' : 'border-slate-800 text-slate-500 hover:text-slate-300'}`}
                          >
                            <Star size={12} className={bird.starred ? "fill-yellow-400" : ""} />
                          </button>
                          <button 
                            onClick={() => {
                              setCustomPhotoInput(bird.customImage || '');
                              setShowPhotoModal(bird.id);
                            }}
                            className="p-1.5 rounded-lg border border-slate-800 text-slate-500 hover:text-slate-300 transition-all"
                            title="Replace Photo"
                          >
                            <Camera size={12} />
                          </button>
                          <ChevronRight size={14} className="text-slate-600" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* SCREEN B: DETAILED SPECIFIC BIRD SCREEN */}
            {selectedBird && (
              <div className="space-y-4 animate-fadeIn">
                {/* Back button */}
                <button 
                  onClick={() => setSelectedBird(null)}
                  className="flex items-center space-x-1 py-1 px-2.5 bg-slate-900 border border-slate-800 rounded-lg text-[10px] text-slate-400 hover:text-slate-200 transition-all"
                >
                  <span>← Back to Discovery</span>
                </button>

                {/* Hero Photo Card */}
                <div className="relative rounded-2xl overflow-hidden border border-slate-800">
                  <img 
                    src={selectedBird.customImage || selectedBird.defaultImage} 
                    alt={selectedBird.commonName} 
                    className="w-full h-44 object-cover"
                    onError={(e) => { e.target.src = selectedBird.defaultImage; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-3">
                    <span className="text-[9px] bg-emerald-500 text-white font-bold px-1.5 py-0.5 rounded-full w-max mb-1">
                      {selectedBird.status}
                    </span>
                    <h2 className="text-lg font-extrabold text-white leading-tight">{selectedBird.commonName}</h2>
                    <p className="text-xs text-emerald-400 italic font-mono">{selectedBird.scientificName}</p>
                  </div>

                  {/* Starred / Spotted quick indicators */}
                  <div className="absolute top-2 right-2 flex space-x-1.5">
                    <button 
                      onClick={() => toggleStarred(selectedBird.id)}
                      className={`p-2 rounded-full border shadow-md backdrop-blur-md transition-all ${selectedBird.starred ? 'bg-yellow-500 text-slate-950 border-yellow-400' : 'bg-slate-900/60 border-slate-700 text-slate-300'}`}
                    >
                      <Star size={12} className={selectedBird.starred ? "fill-slate-950" : ""} />
                    </button>
                    <button 
                      onClick={() => toggleSpotted(selectedBird.id)}
                      className={`p-2 rounded-full border shadow-md backdrop-blur-md transition-all ${selectedBird.spotted ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-900/60 border-slate-700 text-slate-300'}`}
                    >
                      <CheckCircle size={12} className={selectedBird.spotted ? "fill-slate-950" : ""} />
                    </button>
                  </div>
                </div>

                {/* SYNTHESIZED BIRD CALL WIDGET */}
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => playSynthBirdCall(selectedBird.id)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${playingAudioId === selectedBird.id ? 'bg-red-500 text-white animate-pulse' : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'}`}
                    >
                      {playingAudioId === selectedBird.id ? <Volume2 size={16} /> : <Play size={16} className="ml-0.5" />}
                    </button>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Acoustic Call</span>
                      <h4 className="text-xs font-bold text-slate-200">
                        {playingAudioId === selectedBird.id ? 'Playing Bird Call...' : 'Listen to Calls (Synth)'}
                      </h4>
                    </div>
                  </div>
                  {/* Acoustic Pattern Waveform preview */}
                  <div className="flex space-x-0.5 h-6 items-center">
                    {[1, 2, 3, 4, 3, 2, 1, 3, 5, 2, 1, 4, 2].map((h, idx) => (
                      <div 
                        key={idx} 
                        className={`w-[2px] rounded-full transition-all duration-300 ${playingAudioId === selectedBird.id ? 'bg-emerald-400' : 'bg-slate-700'}`} 
                        style={{ height: playingAudioId === selectedBird.id ? `${h * 4}px` : '4px' }}
                      />
                    ))}
                  </div>
                </div>

                {/* DESCRIPTION */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Species Description</span>
                  <p className="text-xs text-slate-300 leading-relaxed">{selectedBird.description}</p>
                </div>

                {/* HABITAT INFO */}
                <div className="space-y-1 bg-slate-900/60 p-2.5 rounded-xl border border-slate-850">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Typical Habitat</span>
                  <p className="text-xs text-slate-200 font-semibold">{selectedBird.habitat}</p>
                </div>

                <div className="space-y-1 bg-slate-900/60 p-2.5 rounded-xl border border-slate-850">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Vocalizations Info</span>
                  <p className="text-xs text-slate-200 italic">{selectedBird.callDescription}</p>
                </div>

                {/* RANGE LIKELIHOOD MAP PORTION */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Likelihood Coverage Zone</span>
                  <div className="relative h-24 bg-emerald-950/20 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    {/* SVG Representation of zones */}
                    <svg className="absolute inset-0 w-full h-full">
                      {selectedBird.zoneCoords.map((zone, idx) => (
                        <circle 
                          key={idx} 
                          cx={`${zone.x}%`} 
                          cy={`${zone.y}%`} 
                          r={zone.r / 2} 
                          fill={selectedBird.color} 
                          fillOpacity="0.2" 
                          stroke={selectedBird.color} 
                          strokeWidth="1.5" 
                          strokeDasharray="4 2" 
                        />
                      ))}
                    </svg>
                    <div className="absolute bottom-1 left-2 bg-slate-900/90 border border-slate-800 px-1.5 py-0.5 rounded text-[8px] text-slate-300 flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: selectedBird.color }}></div>
                      <span>Native Habitat Range (Simulated)</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* SCREEN C: MAPS SCREEN */}
            {activeTab === 'map' && (
              <div className="space-y-4 animate-fadeIn flex flex-col h-full">
                
                {/* Map Control Settings Widget */}
                <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-200">Interactive GPS Map</span>
                    <button 
                      onClick={() => setMapClickMode(!mapClickMode)}
                      className={`text-[10px] px-2 py-1 rounded font-bold transition-all ${mapClickMode ? 'bg-red-600 text-white animate-pulse' : 'bg-emerald-600 text-slate-950 hover:bg-emerald-500'}`}
                    >
                      {mapClickMode ? 'Cancel Pin' : 'Drop Sighting Pin'}
                    </button>
                  </div>
                  
                  {/* Layer Toggle Button Row */}
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => setShowZones(!showZones)}
                      className={`flex-1 flex items-center justify-center space-x-1 py-1 px-2 rounded-lg text-[9px] font-bold border transition-all ${showZones ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-500'}`}
                    >
                      <Layers size={10} />
                      <span>Likelihood Zones</span>
                    </button>
                    <button 
                      onClick={() => setShowPins(!showPins)}
                      className={`flex-1 flex items-center justify-center space-x-1 py-1 px-2 rounded-lg text-[9px] font-bold border transition-all ${showPins ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-500'}`}
                    >
                      <MapPin size={10} />
                      <span>User Pins</span>
                    </button>
                  </div>

                  {/* Filter Pins by Bird Dropdown */}
                  <div className="flex items-center space-x-2">
                    <span className="text-[9px] text-slate-500 font-bold">Filter Sightings:</span>
                    <select 
                      value={mapSightingFilter}
                      onChange={(e) => setMapSightingFilter(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded px-1.5 py-0.5 text-[9px] text-slate-300 outline-none flex-1"
                    >
                      <option value="all">All Spotted Birds</option>
                      {birds.map(b => (
                        <option key={b.id} value={b.id}>{b.commonName}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* FULL MAPPED SVG CANVAS */}
                <div className="relative flex-1 min-h-[300px] bg-emerald-950/20 border border-slate-800 rounded-2xl overflow-hidden">
                  
                  {/* Decorative stylized map layout grids and items */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
                  
                  {/* Fake Rivers and Trails on SVG */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    {/* Winding Blue River */}
                    <path d="M 0 50 Q 80 80 150 140 T 375 250" fill="none" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="12" />
                    {/* Walking Forest Trail */}
                    <path d="M 50 0 Q 150 100 280 200 T 350 350" fill="none" stroke="rgba(217, 119, 6, 0.15)" strokeWidth="3" strokeDasharray="5 3" />
                  </svg>

                  {/* MAP INTERACTION LAYER TRIGGER */}
                  <div 
                    onClick={handleMapClick}
                    className={`absolute inset-0 z-10 ${mapClickMode ? 'cursor-crosshair border-2 border-red-500 bg-red-500/5' : ''}`}
                  />

                  {/* LIKELIHOOD HABITAT ZONES SVG RENDERS */}
                  {showZones && (
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      {birds.map(bird => {
                        // If filtering by bird, only render that bird's likelihood zones
                        if (mapSightingFilter !== 'all' && bird.id !== mapSightingFilter) return null;
                        return bird.zoneCoords.map((zone, idx) => (
                          <circle 
                            key={`${bird.id}-${idx}`} 
                            cx={`${zone.x}%`} 
                            cy={`${zone.y}%`} 
                            r={zone.r / 1.5} 
                            fill={bird.color} 
                            fillOpacity="0.12" 
                            stroke={bird.color} 
                            strokeWidth="1" 
                            strokeDasharray="3 3" 
                          />
                        ));
                      })}
                    </svg>
                  )}

                  {/* PIN RENDERING */}
                  {showPins && sightings
                    .filter(s => mapSightingFilter === 'all' || s.birdId === mapSightingFilter)
                    .map(s => {
                      const bird = birds.find(b => b.id === s.birdId);
                      return (
                        <button 
                          key={s.id}
                          onClick={() => setSelectedMapPin(s)}
                          className="absolute w-5 h-5 rounded-full border-2 border-white shadow-lg flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 z-20 hover:scale-125 transition-all"
                          style={{ 
                            left: `${s.x}%`, 
                            top: `${s.y}%`, 
                            backgroundColor: bird ? bird.color : '#10b981' 
                          }}
                        >
                          <MapPin size={8} className="text-white" />
                        </button>
                      );
                  })}

                  {/* MAP INSTRUCTIONS / ALERT HELPERS */}
                  {mapClickMode && (
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-red-600 px-3 py-1 rounded-full text-[9px] font-bold text-white z-20 shadow-md animate-bounce">
                      Tap anywhere on the map to drop a pin!
                    </div>
                  )}

                  {/* POPUP SIGHTING CARD ON SELECTION */}
                  {selectedMapPin && (
                    <div className="absolute bottom-2 left-2 right-2 bg-slate-900 border border-slate-800 p-2.5 rounded-xl z-30 shadow-2xl flex items-center justify-between animate-fadeIn">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={birds.find(b => b.id === selectedMapPin.birdId)?.defaultImage} 
                          alt="sighting" 
                          className="w-10 h-10 object-cover rounded" 
                        />
                        <div>
                          <h4 className="text-xs font-bold text-slate-100">
                            {birds.find(b => b.id === selectedMapPin.birdId)?.commonName}
                          </h4>
                          <p className="text-[9px] text-slate-400">
                            Spotted by: <span className="text-emerald-400 font-bold">{selectedMapPin.user}</span> • {selectedMapPin.date}
                          </p>
                          <p className="text-[8px] text-slate-500 font-mono">
                            GPS: {selectedMapPin.lat}, {selectedMapPin.lon}
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setSelectedMapPin(null)}
                        className="text-[10px] text-slate-500 hover:text-slate-300 font-bold px-1.5 py-0.5 rounded"
                      >
                        ✕
                      </button>
                    </div>
                  )}

                </div>

              </div>
            )}

            {/* SCREEN D: IDENTIFY SECTIONS */}
            {activeTab === 'identify' && (
              <div className="space-y-4 animate-fadeIn">
                
                {/* Method selector toggle */}
                <div className="flex space-x-1 p-1 bg-slate-900 border border-slate-800 rounded-lg">
                  <button 
                    onClick={() => setIdentifyMode('audio')}
                    className={`flex-1 flex items-center justify-center space-x-1 py-1.5 text-xs font-bold rounded ${identifyMode === 'audio' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
                  >
                    <Mic size={12} />
                    <span>Acoustic ID</span>
                  </button>
                  <button 
                    onClick={() => setIdentifyMode('camera')}
                    className={`flex-1 flex items-center justify-center space-x-1 py-1.5 text-xs font-bold rounded ${identifyMode === 'camera' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
                  >
                    <Camera size={12} />
                    <span>Photo ID</span>
                  </button>
                </div>

                {/* METHOD A: BIRD CALL DETECTION WIDGET */}
                {identifyMode === 'audio' && (
                  <div className="space-y-4">
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-center flex flex-col items-center justify-center space-y-4">
                      
                      {/* Interactive Visual Audio Wave Loop */}
                      <div className="relative w-24 h-24 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center">
                        <div className={`absolute inset-0 rounded-full bg-emerald-500/5 transition-all duration-300 ${isRecording ? 'animate-ping' : ''}`}></div>
                        
                        {isRecording ? (
                          <div className="flex space-x-1 h-8 items-center">
                            {[1, 3, 5, 3, 2, 4, 6, 2, 4, 1].map((h, i) => (
                              <div 
                                key={i} 
                                className="w-[3px] bg-emerald-400 rounded-full animate-pulse" 
                                style={{ height: `${h * 4}px`, animationDelay: `${i * 0.1}s` }}
                              />
                            ))}
                          </div>
                        ) : (
                          <Mic size={32} className="text-slate-500" />
                        )}
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-slate-200">
                          {isRecording ? `Recording... ${recordingProgress}%` : 'Simulate BirdNET-Go Upload'}
                        </h4>
                        <p className="text-[10px] text-slate-500 max-w-[240px] mt-1 mx-auto">
                          Click Record Call to simulate a 3-second audio recording, uploading it, and receiving bird predictions.
                        </p>
                      </div>

                      {/* Record Action button */}
                      <button 
                        onClick={runAudioIdentification}
                        className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all ${isRecording ? 'bg-red-600 text-white cursor-not-allowed' : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'}`}
                        disabled={isRecording}
                      >
                        {isRecording ? 'Listening for Songs...' : 'Record Bird Call'}
                      </button>

                    </div>

                    {/* RESULTS DISPLAY PANEL */}
                    {audioResult && (
                      <div className="bg-slate-900 border border-emerald-500/20 rounded-xl p-3 space-y-2.5 animate-fadeIn">
                        <div className="flex justify-between items-center pb-1.5 border-b border-slate-800">
                          <span className="text-[10px] uppercase font-bold text-emerald-400">Classified Successfully</span>
                          <span className="text-[9px] text-slate-500 font-mono">{audioResult.timestamp}</span>
                        </div>

                        <div className="flex items-center space-x-3">
                          <img 
                            src={audioResult.prediction.defaultImage} 
                            alt={audioResult.prediction.commonName} 
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div>
                            <h4 className="text-xs font-bold text-slate-200">{audioResult.prediction.commonName}</h4>
                            <p className="text-[10px] text-slate-400 italic">{audioResult.prediction.scientificName}</p>
                            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                              Confidence Match: {(audioResult.confidence * 100).toFixed(0)}%
                            </span>
                          </div>
                        </div>

                        {/* Alternative list breakdown */}
                        <div className="bg-slate-950 p-2 rounded-lg space-y-1">
                          <span className="text-[9px] font-bold text-slate-400 block mb-1">Alternative Potential Matches:</span>
                          {audioResult.alternatives.map((alt, idx) => (
                            <div key={idx} className="flex justify-between text-[9px] text-slate-500">
                              <span>{alt.bird.commonName}</span>
                              <span className="font-mono">{(alt.confidence * 100).toFixed(0)}%</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex space-x-2 pt-1">
                          <button 
                            onClick={() => {
                              toggleSpotted(audioResult.prediction.id);
                              // Add simulated sighting pin
                              const newPin = {
                                id: Date.now(),
                                birdId: audioResult.prediction.id,
                                lat: 35.424,
                                lon: -120.744,
                                date: 'Today (Via Audio)',
                                user: 'You (Audio ID)',
                                x: 45 + (Math.random() * 20 - 10),
                                y: 50 + (Math.random() * 20 - 10)
                              };
                              setSightings([...sightings, newPin]);
                              setAudioResult(null);
                            }}
                            className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg text-[10px] font-bold transition-all"
                          >
                            Add Sighting Pin Here
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* METHOD B: PHOTOGRAPHIC CAMERA DETECTION WIDGET */}
                {identifyMode === 'camera' && (
                  <div className="space-y-4">
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-center space-y-3">
                      
                      {/* Photo Target Chooser Grid */}
                      <span className="text-[10px] font-bold text-slate-500 block uppercase tracking-wider">
                        Select Bird Picture to Simulate GCV API Upload
                      </span>
                      
                      <div className="grid grid-cols-5 gap-1">
                        {birds.map(b => (
                          <button 
                            key={b.id}
                            onClick={() => runImageIdentification(b)}
                            className="border border-slate-800 rounded overflow-hidden hover:scale-105 transition-all focus:ring-1 focus:ring-emerald-500"
                            title={`Snap ${b.commonName}`}
                          >
                            <img src={b.defaultImage} alt="thumbnail" className="w-full h-8 object-cover" />
                          </button>
                        ))}
                      </div>

                      {/* Viewfinder Preview Area */}
                      <div className="relative aspect-video rounded-xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center">
                        {cameraImageSelected ? (
                          <div className="absolute inset-0">
                            <img src={cameraImageSelected} alt="viewfinder" className="w-full h-full object-cover" />
                            {isCapturing && (
                              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-slate-200">
                                <UploadCloud size={24} className="animate-bounce text-emerald-400" />
                                <span className="text-[10px] font-bold mt-1">Analyzing via Google Cloud Vision API...</span>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="text-center p-4">
                            <Camera size={24} className="mx-auto text-slate-700 mb-1" />
                            <span className="text-[10px] text-slate-500">Viewfinder Screen</span>
                          </div>
                        )}
                      </div>

                      <p className="text-[9px] text-slate-500">
                        Tap one of the bird thumbnails above to load it into the simulated camera frame and upload it.
                      </p>
                    </div>

                    {/* Camera Result Panel */}
                    {cameraResult && (
                      <div className="bg-slate-900 border border-cyan-500/20 rounded-xl p-3 space-y-2 animate-fadeIn">
                        <div className="flex justify-between items-center pb-1 border-b border-slate-800">
                          <span className="text-[9px] uppercase font-bold text-cyan-400">Google Vision Results</span>
                          <span className="text-[9px] font-bold text-emerald-400">Match: {(cameraResult.confidence * 100).toFixed(0)}%</span>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-slate-200">Identified: {cameraResult.prediction.commonName}</h4>
                          <p className="text-[9px] text-slate-400 italic mb-2">{cameraResult.prediction.scientificName}</p>
                          
                          {/* Label entities extracted by GCV */}
                          <div className="flex flex-wrap gap-1">
                            {cameraResult.labels.map((label, idx) => (
                              <span key={idx} className="bg-slate-950 text-[8px] text-slate-400 border border-slate-800 px-1 py-0.5 rounded">
                                {label}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex space-x-2 pt-2">
                          <button 
                            onClick={() => {
                              toggleSpotted(cameraResult.prediction.id);
                              setCameraResult(null);
                              setCameraImageSelected(null);
                            }}
                            className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg text-[10px] font-bold transition-all"
                          >
                            Mark Spotted & Close
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

              </div>
            )}

            {/* SCREEN E: USER ACCOUNT SECTION */}
            {activeTab === 'account' && (
              <div className="space-y-4 animate-fadeIn">
                
                {/* User Bio Card */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-600 flex items-center justify-center border-2 border-emerald-400 text-white font-extrabold text-xl">
                    BE
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-200">BirdExplorerDemo</h3>
                    <p className="text-xs text-emerald-400 font-bold">Budding Ornithologist (Lv. 2)</p>
                    <p className="text-[9px] text-slate-500">Joined: May 2026</p>
                  </div>
                </div>

                {/* Sighting Statistics Grid */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-900/60 border border-slate-850 p-2 rounded-xl text-center">
                    <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Spotted</span>
                    <strong className="text-emerald-400 text-sm font-mono">{totalSpottedCount}</strong>
                    <span className="text-[8px] text-slate-400 block mt-0.5">species</span>
                  </div>
                  <div className="bg-slate-900/60 border border-slate-850 p-2 rounded-xl text-center">
                    <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Stars</span>
                    <strong className="text-yellow-400 text-sm font-mono">{totalStarredCount}</strong>
                    <span className="text-[8px] text-slate-400 block mt-0.5">species</span>
                  </div>
                  <div className="bg-slate-900/60 border border-slate-850 p-2 rounded-xl text-center">
                    <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Pins</span>
                    <strong className="text-cyan-400 text-sm font-mono">{sightings.length}</strong>
                    <span className="text-[8px] text-slate-400 block mt-0.5">sightings</span>
                  </div>
                </div>

                {/* Profile Controls Settings */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-3">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Local Sandbox Administration</span>
                  
                  <div className="space-y-1.5">
                    <button 
                      onClick={() => {
                        setBirds(INITIAL_BIRDS);
                        setSightings(INITIAL_SIGHTINGS);
                      }}
                      className="w-full py-2 bg-slate-950 hover:bg-slate-850 text-slate-300 border border-slate-800 rounded-lg text-xs font-semibold transition-all flex items-center justify-center space-x-2"
                    >
                      <RotateCcw size={12} />
                      <span>Reset Sandbox Settings</span>
                    </button>
                    <button 
                      onClick={() => {
                        setSightings([]);
                      }}
                      className="w-full py-2 bg-red-950/20 hover:bg-red-950/40 text-red-400 border border-red-900/30 rounded-lg text-xs font-semibold transition-all flex items-center justify-center space-x-2"
                    >
                      <Trash2 size={12} />
                      <span>Clear Sightings Map Pins</span>
                    </button>
                  </div>
                </div>

                {/* Project Specs Quick Access Info */}
                <div className="bg-slate-900/40 p-3 border border-slate-850 rounded-xl space-y-1 text-slate-400 leading-normal">
                  <div className="flex items-center space-x-1 text-emerald-400">
                    <Info size={12} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Prototype Notes</span>
                  </div>
                  <p className="text-[10px]">
                    This is a mock running in a React environment representing how your compiled application will feel and navigate in real-time inside Expo Go once connected to your APIs.
                  </p>
                </div>

              </div>
            )}

          </div>

          {/* DYNAMIC MODALS SECTION */}
          {/* Sighting Pin Adding Modal */}
          {showAddPinDialog && (
            <div className="absolute inset-x-0 bottom-0 top-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-end justify-center">
              <div className="bg-slate-900 border-t border-slate-800 rounded-t-3xl w-full p-4 space-y-4 animate-slideUp">
                
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-extrabold text-slate-100 flex items-center space-x-1.5">
                    <MapPin size={14} className="text-red-500 animate-bounce" />
                    <span>Configure Sighting Map Pin</span>
                  </h3>
                  <button 
                    onClick={() => setShowAddPinDialog(null)}
                    className="text-xs text-slate-500 hover:text-slate-300"
                  >
                    Cancel
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="text-[10px] text-slate-400 font-mono bg-slate-950 p-2 rounded border border-slate-850">
                    Calculated Location Coordinates:<br />
                    Lat: {(35.42 + (showAddPinDialog.y - 50) * 0.0005).toFixed(4)} • Lon: {(-120.74 + (showAddPinDialog.x - 50) * 0.0005).toFixed(4)}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold block">Which Bird Species did you Spot?</label>
                    <select 
                      value={newPinBirdId}
                      onChange={(e) => setNewPinBirdId(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 outline-none"
                    >
                      {birds.map(b => (
                        <option key={b.id} value={b.id}>{b.commonName}</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    onClick={handleSaveNewPin}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-xl text-xs font-bold transition-all"
                  >
                    Confirm Sighting Pin
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* Photo Replacement Modal */}
          {showPhotoModal && (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-end justify-center">
              <div className="bg-slate-900 border-t border-slate-800 rounded-t-3xl w-full p-4 space-y-4 animate-slideUp">
                
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold text-slate-100">Upload Custom Replacement Image</h3>
                  <button 
                    onClick={() => {
                      setShowPhotoModal(null);
                      setCustomPhotoInput('');
                    }}
                    className="text-xs text-slate-500 hover:text-slate-300"
                  >
                    Cancel
                  </button>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Insert a web image URL below to simulate snapping or selecting a custom bird photo on your device:
                  </p>
                  
                  <input 
                    type="text" 
                    value={customPhotoInput}
                    onChange={(e) => setCustomPhotoInput(e.target.value)}
                    placeholder="https://images.unsplash.com/... or blank"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 outline-none"
                  />

                  {/* Preset alternative images as quick buttons */}
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Quick Preset Replacements:</span>
                    <div className="flex space-x-1.5">
                      <button 
                        onClick={() => setCustomPhotoInput('https://images.unsplash.com/photo-1548543597-d82084c8d578?auto=format&fit=crop&w=400&q=80')}
                        className="bg-slate-950 border border-slate-800 px-1.5 py-1 rounded text-[9px] hover:bg-slate-850"
                      >
                        Alt Cardinal
                      </button>
                      <button 
                        onClick={() => setCustomPhotoInput('https://images.unsplash.com/photo-1520121401995-928cd50d4e27?auto=format&fit=crop&w=400&q=80')}
                        className="bg-slate-950 border border-slate-800 px-1.5 py-1 rounded text-[9px] hover:bg-slate-850"
                      >
                        Alt Robin
                      </button>
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <button 
                      onClick={() => handleSavePhoto(showPhotoModal)}
                      className="flex-1 py-2 bg-emerald-600 text-slate-950 rounded-lg text-xs font-bold hover:bg-emerald-500"
                    >
                      Save Custom Photo
                    </button>
                    {birds.find(b => b.id === showPhotoModal)?.customImage && (
                      <button 
                        onClick={() => {
                          setCustomPhotoInput('');
                          handleSavePhoto(showPhotoModal);
                        }}
                        className="px-3 py-2 bg-red-950/40 text-red-400 border border-red-900/30 rounded-lg text-xs font-bold"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* BOTTOM MAIN NAV MENU BAR */}
          <div className="absolute bottom-0 inset-x-0 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 flex justify-around py-2.5 z-40">
            <button 
              onClick={() => {
                setActiveTab('home');
                setSelectedBird(null);
              }}
              className={`flex flex-col items-center justify-center space-y-1 transition-all ${activeTab === 'home' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <Bird size={18} />
              <span className="text-[9px] font-medium font-sans">Discover</span>
            </button>

            <button 
              onClick={() => {
                setActiveTab('map');
                setSelectedBird(null);
              }}
              className={`flex flex-col items-center justify-center space-y-1 transition-all ${activeTab === 'map' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <MapIcon size={18} />
              <span className="text-[9px] font-medium font-sans">Bird Map</span>
            </button>

            <button 
              onClick={() => {
                setActiveTab('identify');
                setSelectedBird(null);
              }}
              className={`flex flex-col items-center justify-center space-y-1 transition-all ${activeTab === 'identify' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <div className="relative">
                <Mic size={18} />
                <span className="absolute -top-1 -right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              </div>
              <span className="text-[9px] font-medium font-sans">Identify</span>
            </button>

            <button 
              onClick={() => {
                setActiveTab('account');
                setSelectedBird(null);
              }}
              className={`flex flex-col items-center justify-center space-y-1 transition-all ${activeTab === 'account' ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <User size={18} />
              <span className="text-[9px] font-medium font-sans">Account</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}