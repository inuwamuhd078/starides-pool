import React from 'react';
import { User, Users, Info } from 'lucide-react';

const RideSelection = ({ distanceKm, onSelect, selectedMode }) => {
    const standardFare = 200 + (distanceKm * 100);
    const poolFare = Math.round(standardFare * 0.6);

    const modes = [
        {
            id: 'SOLO',
            name: 'Solo Ride',
            price: standardFare,
            discount: 0,
            description: 'Private ride, direct route',
            icon: <User className="w-6 h-6" />,
            tag: 'Fastest'
        },
        {
            id: 'POOL',
            name: 'Pool Mode',
            price: poolFare,
            discount: 40,
            description: 'Share with others heading your way',
            icon: <Users className="w-6 h-6" />,
            tag: '40% OFF'
        }
    ];

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold font-display text-slate-800">Select Ride Mode</h3>
                <div className="flex items-center text-xs text-slate-500 gap-1 bg-slate-100 px-2 py-1 rounded-full">
                    <Info className="w-3 h-3" />
                    <span>Fare: ₦200 base + ₦100/km</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modes.map((mode) => (
                    <div
                        key={mode.id}
                        onClick={() => onSelect(mode.id)}
                        className={`
              relative cursor-pointer transition-all duration-300 transform
              card hover:border-primary border-2 flex flex-col justify-between
              ${selectedMode === mode.id
                                ? 'border-primary bg-indigo-50/30 scale-[1.02] shadow-md'
                                : 'border-slate-100 hover:shadow-md'
                            }
            `}
                    >
                        {mode.tag && (
                            <span className={`
                absolute -top-3 right-4 px-3 py-0.5 rounded-full text-xs font-bold text-white
                ${mode.id === 'POOL' ? 'bg-secondary' : 'bg-primary-dark'}
              `}>
                                {mode.tag}
                            </span>
                        )}

                        <div className="flex items-start gap-4">
                            <div className={`
                p-3 rounded-xl 
                ${selectedMode === mode.id ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}
              `}>
                                {mode.icon}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-slate-800 text-lg">{mode.name}</h4>
                                    <div className="text-right">
                                        <div className="text-xl font-black text-slate-900">₦{mode.price}</div>
                                        {mode.discount > 0 && (
                                            <div className="text-xs text-secondary font-bold line-through opacity-70">
                                                ₦{standardFare}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                                    {mode.description}
                                </p>
                            </div>
                        </div>

                        {selectedMode === mode.id && (
                            <div className="mt-4 pt-4 border-t border-indigo-100 flex items-center justify-between">
                                <span className="text-xs font-medium text-primary">Selected for your trip</span>
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RideSelection;
