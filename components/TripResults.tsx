
import React from 'react';
import { Trip } from '../types';

interface TripResultsProps {
    trips: Trip[];
    onSelectTrip: (trip: Trip) => void;
    onBack: () => void;
}

const TripCard: React.FC<{ trip: Trip; onSelectTrip: (trip: Trip) => void; }> = ({ trip, onSelectTrip }) => {
    const availableSeats = trip.seats.filter(s => s.status === 'available').length;

    return (
        <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex-grow">
                <div className="flex items-center space-x-4">
                    <div>
                        <div className="text-2xl font-bold text-slate-800">{trip.departureTime.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</div>
                        <div className="text-sm text-slate-500">{trip.from.name}</div>
                    </div>
                    <div className="flex flex-col items-center flex-grow">
                        <div className="text-xs text-slate-500">{trip.duration}</div>
                        <div className="w-full h-px bg-slate-200 my-1 relative">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-slate-400"></div>
                             <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-sky-500"></div>
                        </div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-slate-800">{trip.arrivalTime.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</div>
                        <div className="text-sm text-slate-500">{trip.to.name}</div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-end sm:ml-6 w-full sm:w-auto">
                <div className="text-xl font-bold text-sky-600 mb-2">{trip.price} €</div>
                <div className="text-sm text-slate-600 mb-2">Свободных мест: {availableSeats}</div>
                <button 
                    onClick={() => onSelectTrip(trip)} 
                    className="w-full sm:w-auto bg-sky-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-opacity-75 transition"
                    disabled={availableSeats === 0}
                >
                    {availableSeats > 0 ? 'Выбрать места' : 'Мест нет'}
                </button>
            </div>
        </div>
    );
};


const TripResults: React.FC<TripResultsProps> = ({ trips, onSelectTrip, onBack }) => {
    return (
        <div className="space-y-6">
            <button onClick={onBack} className="text-sky-600 hover:text-sky-800 font-medium transition">&larr; Назад к поиску</button>
            {trips.length > 0 ? (
                trips.map(trip => <TripCard key={trip.id} trip={trip} onSelectTrip={onSelectTrip} />)
            ) : (
                <div className="bg-white text-center p-8 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold text-slate-700">Рейсы не найдены</h3>
                    <p className="text-slate-500 mt-2">Попробуйте изменить дату или направление.</p>
                </div>
            )}
        </div>
    );
};

export default TripResults;
