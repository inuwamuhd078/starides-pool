import React, { useState } from 'react';
import RideSelection from './components/RideSelection';
import DriverDashboard from './components/DriverDashboard';
import { calculateFare, findPoolMatch } from './utils/matching';
import { MapPin, Navigation, Car, Clock, ShieldCheck, UserCircle, Briefcase } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to handle map view updates
function MapUpdater({ center }) {
  const map = useMap();
  map.setView(center, 13);
  return null;
}

// Mock data for existing WAITING pool requests
const MOCK_WAITING_REQUESTS = [
  { id: 'ride_123', pickup: [7.38, 9.05], dropoff: [7.48, 9.15], user: 'Alice' },
  { id: 'ride_456', pickup: [7.40, 9.07], dropoff: [7.50, 9.17], user: 'Bob' }
];

const MOCK_DRIVER_JOBS = [
  {
    id: 'job_789',
    isPool: true,
    earnings: 2450,
    p1_pickup: 'Baze University Gate 1',
    p2_pickup: 'Living Faith Church, Jahi',
    p1_dropoff: 'Transcorp Hilton',
    p2_dropoff: 'Silverbird Galleria'
  },
  {
    id: 'job_101',
    isPool: false,
    earnings: 1200,
    pickup: 'Central Area, Abuja',
    dropoff: 'Gwarinpa Estate'
  }
];

function App() {
  const [role, setRole] = useState('RIDER'); // RIDER or DRIVER
  const [pickup, setPickup] = useState('Baze University, Abuja');
  const [dropoff, setDropoff] = useState('Central Business District, Abuja');
  const [mode, setMode] = useState('SOLO');
  const [distance, setDistance] = useState(8.5); // Mocked 8.5km
  const [isRequesting, setIsRequesting] = useState(false);
  const [matchFound, setMatchFound] = useState(null);
  const [mapCenter, setMapCenter] = useState([9.057, 7.411]); // Abuja approx coords

  const handleRequestRide = () => {
    setIsRequesting(true);

    // Simulate API call and matching algorithm
    setTimeout(() => {
      if (mode === 'POOL') {
        const newReq = { pickup: [7.39, 9.06], dropoff: [7.49, 9.16] }; // Current request coords
        const match = findPoolMatch(newReq, MOCK_WAITING_REQUESTS);
        if (match) {
          setMatchFound(match);
        }
      }
      setIsRequesting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Car className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black font-display tracking-tight">
              Starides <span className="text-primary">Pool</span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setRole(role === 'RIDER' ? 'DRIVER' : 'RIDER')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all ${role === 'RIDER' ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'
                }`}
            >
              {role === 'RIDER' ? <UserCircle size={18} /> : <Briefcase size={18} />}
              {role === 'RIDER' ? 'Rider Mode' : 'Driver Mode'}
            </button>
            <div className="bg-indigo-100 text-primary px-3 py-1 rounded-full text-sm font-bold hidden md:block">
              ₦5,200 Credits
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm" />
          </div>
        </div>
      </header>

      {role === 'RIDER' ? (
        <main className="max-w-4xl mx-auto p-6 space-y-8">
          {/* Route Planner */}
          <section className="card space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <Navigation className="text-primary w-5 h-5" />
              <h2 className="text-lg font-bold text-slate-800">Where are you heading?</h2>
            </div>

            <div className="space-y-4 relative">
              <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-slate-200 dashed" />

              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="z-10 bg-white p-1 rounded-full border-2 border-primary">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Pickup Location</label>
                  <input
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-700 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="z-10 bg-white p-1 rounded-full border-2 border-secondary">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] uppercase font-black text-slate-400 tracking-wider">Dropoff Location</label>
                  <input
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    className="w-full bg-transparent font-bold text-slate-700 outline-none"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Ride Selection */}
          <section className="space-y-4">
            <RideSelection
              distanceKm={distance}
              selectedMode={mode}
              onSelect={setMode}
            />
          </section>

          {/* Action Button */}
          <div className="pt-4">
            <button
              onClick={handleRequestRide}
              disabled={isRequesting}
              className={`
                w-full py-4 rounded-2xl font-black text-xl transition-all shadow-xl
                ${isRequesting
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-primary text-white hover:bg-primary-dark active:scale-[0.98]'
                }
              `}
            >
              {isRequesting ? (
                <div className="flex items-center justify-center gap-3">
                  <Clock className="w-6 h-6 animate-spin" />
                  <span>Finding {mode === 'POOL' ? 'Matches' : 'Drivers'}...</span>
                </div>
              ) : `Book ${mode === 'POOL' ? 'Pool' : 'Solo'} Ride`}
            </button>
          </div>

          {/* Match Feedback */}
          {matchFound && (
            <div className="bg-emerald-50 border-2 border-emerald-100 p-6 rounded-2xl flex items-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-emerald-500 p-2 rounded-xl text-white">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-emerald-900 text-lg">Perfect Match Found!</h4>
                <p className="text-emerald-700 text-sm">
                  We've matched you with <strong>{matchFound.user}</strong>.
                  Your driver is picking them up first. You're saving 40% on this trip!
                </p>
              </div>
            </div>
          )}

          {/* Map Section */}
          <div className="card h-80 p-0 overflow-hidden relative border-2 border-slate-100 shadow-inner">
            <MapContainer
              center={mapCenter}
              zoom={13}
              style={{ height: '100%', width: '100%', zIndex: 1 }}
              scrollWheelZoom={false}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapUpdater center={mapCenter} />
              <Marker position={mapCenter}>
                <Popup>
                  {pickup}
                </Popup>
              </Marker>
            </MapContainer>

            {!isRequesting && !matchFound && (
              <div className="absolute top-4 right-4 z-[1000] bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg border border-indigo-100 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] uppercase font-black text-indigo-900 tracking-wider">Live Traffic Active</span>
              </div>
            )}
          </div>
        </main>
      ) : (
        <div className="max-w-4xl mx-auto py-6">
          <DriverDashboard jobs={MOCK_DRIVER_JOBS} />
        </div>
      )}
    </div>
  );
}

export default App;
