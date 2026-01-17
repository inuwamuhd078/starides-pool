import React from 'react';
import { MapPin, Route, Users, Navigation2, CheckCircle } from 'lucide-react';

const DriverDashboard = ({ jobs }) => {
    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 p-6 space-y-8">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black font-display">Driver Hub</h1>
                    <p className="text-slate-400 text-sm">Welcome back, Captain Star</p>
                </div>
                <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-2 rounded-full flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider">Online</span>
                </div>
            </header>

            <div className="grid grid-cols-1 gap-6">
                <h2 className="text-sm font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                    <Navigation2 className="w-4 h-4" />
                    Active Job Queue
                </h2>

                {jobs.length === 0 ? (
                    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-12 text-center space-y-4">
                        <div className="bg-slate-700 w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-slate-500">
                            <Route className="w-8 h-8" />
                        </div>
                        <p className="text-slate-400 font-medium">Scanning for nearby passengers...</p>
                    </div>
                ) : (
                    jobs.map((job) => (
                        <div key={job.id} className="bg-slate-800 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
                            <div className="p-6 bg-slate-700/30 border-b border-slate-700 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-xl ${job.isPool ? 'bg-secondary' : 'bg-primary'}`}>
                                        {job.isPool ? <Users className="w-5 h-5" /> : <Users className="w-5 h-5 opacity-40" />}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg leading-tight">
                                            {job.isPool ? 'Pooled Ride' : 'Solo Ride'}
                                        </h3>
                                        <p className="text-xs text-slate-400 uppercase font-black tracking-tighter">
                                            Earnings: <span className="text-emerald-400">₦{job.earnings}</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="bg-indigo-500 text-white px-4 py-1 rounded-full text-xs font-black">
                                    OPEN
                                </div>
                            </div>

                            <div className="p-6 space-y-6">
                                {/* Route Logic */}
                                <div className="space-y-4 relative">
                                    <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-slate-700 border-l border-dashed" />

                                    {job.isPool ? (
                                        // POOL ROUTE: P1 Pickup -> P2 Pickup -> P1 Drop -> P2 Drop (Optimized)
                                        <div className="space-y-4">
                                            <RoutePoint label="Pickup A (User 1)" address={job.p1_pickup} status="next" />
                                            <RoutePoint label="Pickup B (User 2)" address={job.p2_pickup} status="pending" />
                                            <RoutePoint label="Dropoff A" address={job.p1_dropoff} status="pending" />
                                            <RoutePoint label="Dropoff B" address={job.p2_dropoff} status="pending" />
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <RoutePoint label="Pickup" address={job.pickup} status="next" />
                                            <RoutePoint label="Dropoff" address={job.dropoff} status="pending" />
                                        </div>
                                    )}
                                </div>

                                <button className="w-full bg-white text-slate-900 py-4 rounded-2xl font-black text-lg hover:bg-slate-100 transition-all shadow-lg active:scale-95">
                                    Start Mission
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

const RoutePoint = ({ label, address, status }) => (
    <div className="flex items-start gap-4">
        <div className={`
      z-10 mt-1.5 w-6 h-6 rounded-full border-4 border-slate-800 flex items-center justify-center
      ${status === 'next' ? 'bg-indigo-500 border-indigo-500/20' : 'bg-slate-700'}
    `}>
            {status === 'next' && <Navigation2 className="w-3 h-3 text-white" />}
        </div>
        <div className="flex-1">
            <span className="text-[10px] uppercase font-black text-slate-500 tracking-widest">{label}</span>
            <p className="font-bold text-slate-200 leading-tight">{address}</p>
        </div>
    </div>
);

export default DriverDashboard;
