
import React, { useState, useMemo } from 'react';
import { Trip, Seat, SeatStatus } from '../types';
import { getCityGuide } from '../services/geminiService';

interface SeatSelectorProps {
    trip: Trip;
    onConfirm: (seats: Seat[]) => void;
    onBack: () => void;
}

const SeatIcon: React.FC<{ status: SeatStatus, onClick: () => void }> = ({ status, onClick }) => {
    const baseClasses = "w-10 h-10 m-1 flex items-center justify-center text-xs font-bold rounded-md cursor-pointer transition-all duration-200";
    const statusClasses = {
        available: "bg-white border-2 border-slate-300 text-slate-500 hover:bg-sky-100 hover:border-sky-500",
        selected: "bg-sky-500 border-2 border-sky-600 text-white transform scale-110",
        occupied: "bg-slate-200 border-2 border-slate-300 text-slate-400 cursor-not-allowed"
    };
    return <div className={`${baseClasses} ${statusClasses[status]}`} onClick={status === 'available' || status === 'selected' ? onClick : undefined} />;
};

const SeatSelector: React.FC<SeatSelectorProps> = ({ trip, onConfirm, onBack }) => {
    const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
    const [aiTip, setAiTip] = useState<string | null>(null);
    const [isLoadingAiTip, setIsLoadingAiTip] = useState(false);

    const toggleSeat = (seat: Seat) => {
        if (seat.status === 'occupied') return;
        setSelectedSeats(prev =>
            prev.find(s => s.id === seat.id)
                ? prev.filter(s => s.id !== seat.id)
                : [...prev, seat]
        );
    };
    
    const fetchAiTip = async () => {
        setIsLoadingAiTip(true);
        setAiTip(null);
        const tip = await getCityGuide(trip.to.name);
        setAiTip(tip);
        setIsLoadingAiTip(false);
    };

    const seatsGrid = useMemo(() => {
        const grid = [];
        for (let i = 0; i < 10; i++) {
            const row = trip.seats.slice(i * 4, i * 4 + 4);
            grid.push(
                <div key={i} className="flex justify-center">
                    {row.slice(0, 2).map(seat => {
                        const isSelected = selectedSeats.some(s => s.id === seat.id);
                        return <SeatIcon key={seat.id} status={isSelected ? 'selected' : seat.status} onClick={() => toggleSeat(seat)} />;
                    })}
                    <div className="w-10"></div> {/* Aisle */}
                    {row.slice(2, 4).map(seat => {
                        const isSelected = selectedSeats.some(s => s.id === seat.id);
                        return <SeatIcon key={seat.id} status={isSelected ? 'selected' : seat.status} onClick={() => toggleSeat(seat)} />;
                    })}
                </div>
            );
        }
        return grid;
    }, [trip.seats, selectedSeats]);

    const totalPrice = selectedSeats.length * trip.price;

    return (
        <div className="space-y-6">
            <button onClick={onBack} className="text-sky-600 hover:text-sky-800 font-medium transition">&larr; Назад к результатам</button>
            <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col lg:flex-row gap-8">
                <div className="lg:w-1/2">
                    <h2 className="text-xl font-semibold mb-4 text-slate-700">Выберите места</h2>
                    <div className="p-4 bg-slate-50 border rounded-lg">
                        <div className="mb-4 text-center text-sm font-semibold text-slate-500">Перед</div>
                        {seatsGrid}
                    </div>
                    <div className="flex justify-around mt-4 text-sm text-slate-600">
                        <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-white border-2 border-slate-300 mr-2"></div>Свободно</div>
                        <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-sky-500 mr-2"></div>Выбрано</div>
                        <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-slate-200 mr-2"></div>Занято</div>
                    </div>
                </div>
                <div className="lg:w-1/2">
                     <h2 className="text-xl font-semibold mb-4 text-slate-700">Детали поездки</h2>
                     <div className="bg-slate-50 p-4 rounded-lg space-y-2 mb-4">
                        <p><strong>Маршрут:</strong> {trip.from.name} &rarr; {trip.to.name}</p>
                        <p><strong>Отправление:</strong> {trip.departureTime.toLocaleString('ru-RU')}</p>
                        <p><strong>Прибытие:</strong> {trip.arrivalTime.toLocaleString('ru-RU')}</p>
                        <p><strong>Цена за место:</strong> {trip.price} €</p>
                    </div>

                    <div className="bg-sky-50 p-4 rounded-lg mb-4">
                        <button onClick={fetchAiTip} disabled={isLoadingAiTip} className="w-full text-sky-700 font-semibold py-2 px-4 rounded-lg hover:bg-sky-100 transition disabled:opacity-50 flex items-center justify-center">
                            {isLoadingAiTip && <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
                            Спросить ИИ о городе {trip.to.name}
                        </button>
                        {aiTip && <div className="mt-3 text-sm text-slate-700 whitespace-pre-wrap p-3 bg-white rounded">{aiTip}</div>}
                    </div>

                    <div className="mt-auto pt-4 border-t">
                        <div className="text-2xl font-bold mb-4">Итого: {totalPrice.toFixed(2)} €</div>
                        <button 
                            onClick={() => onConfirm(selectedSeats)} 
                            disabled={selectedSeats.length === 0}
                            className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-300 transition-all duration-300 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed">
                            Продолжить
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SeatSelector;
