
import React from 'react';
import { Trip, Seat } from '../types';

interface SuccessViewProps {
    trip: Trip;
    seats: Seat[];
    onGoHome: () => void;
}

const SuccessView: React.FC<SuccessViewProps> = ({ trip, seats, onGoHome }) => {
    const seatNumbers = seats.map(s => s.number).join(', ');

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Билеты успешно куплены!</h2>
            <p className="text-slate-600 mb-6">Информация о поездке отправлена на вашу электронную почту.</p>
            
            <div className="bg-slate-50 p-4 rounded-lg mb-6 text-left space-y-2">
                <h3 className="text-lg font-semibold text-slate-700 border-b pb-2 mb-2">Детали вашей поездки</h3>
                <p><strong>Маршрут:</strong> {trip.from.name} &rarr; {trip.to.name}</p>
                <p><strong>Дата и время:</strong> {trip.departureTime.toLocaleString('ru-RU')}</p>
                <p><strong>Места:</strong> {seatNumbers}</p>
            </div>

            <button
                onClick={onGoHome}
                className="w-full sm:w-auto bg-sky-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-300 transition-all duration-300 ease-in-out">
                На главную
            </button>
        </div>
    );
};

export default SuccessView;
