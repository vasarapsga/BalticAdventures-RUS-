
import React, { useState } from 'react';
import { Trip, Seat } from '../types';

interface BookingConfirmationProps {
    trip: Trip;
    seats: Seat[];
    onConfirm: () => void;
    onBack: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ trip, seats, onConfirm, onBack }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const totalPrice = seats.length * trip.price;
    const seatNumbers = seats.map(s => s.number).join(', ');

    const canConfirm = name.trim() !== '' && email.includes('@');

    return (
        <div className="space-y-6">
             <button onClick={onBack} className="text-sky-600 hover:text-sky-800 font-medium transition">&larr; Назад к выбору мест</button>
            <div className="bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-2xl font-bold mb-6 text-center text-slate-800">Подтверждение заказа</h2>

                <div className="bg-slate-50 p-4 rounded-lg mb-6 space-y-3">
                    <h3 className="text-lg font-semibold text-slate-700 border-b pb-2 mb-2">Детали вашей поездки</h3>
                    <p><strong>Маршрут:</strong> {trip.from.name} &rarr; {trip.to.name}</p>
                    <p><strong>Дата и время:</strong> {trip.departureTime.toLocaleString('ru-RU')}</p>
                    <p><strong>Выбранные места:</strong> {seatNumbers}</p>
                    <p className="text-xl font-bold text-sky-600"><strong>Итого к оплате:</strong> {totalPrice.toFixed(2)} €</p>
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-slate-700 mb-4">Данные пассажира</h3>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-600 mb-1">Имя и Фамилия</label>
                            <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition" placeholder="Иван Иванов" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-1">Email</label>
                            <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition" placeholder="ivan.ivanov@example.com" />
                        </div>
                    </div>
                </div>

                <button 
                    onClick={onConfirm} 
                    disabled={!canConfirm}
                    className="mt-8 w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed">
                    Оплатить и получить билет
                </button>
            </div>
        </div>
    );
};

export default BookingConfirmation;
