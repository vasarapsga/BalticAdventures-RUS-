
import { City, Trip, Seat, SeatStatus } from '../types';

export const CITIES: City[] = [
    { name: 'Рига', country: 'Латвия' },
    { name: 'Таллин', country: 'Эстония' },
    { name: 'Вильнюс', country: 'Литва' },
    { name: 'Калининград', country: 'Россия' },
    { name: 'Хельсинки', country: 'Финляндия' },
    { name: 'Лиепая', country: 'Латвия' },
    { name: 'Тарту', country: 'Эстония' },
    { name: 'Каунас', country: 'Литва' },
    { name: 'Даугавпилс', country: 'Латвия' },
];

const getCityByName = (name: string): City | undefined => CITIES.find(c => c.name === name);

const generateSeats = (): Seat[] => {
    return Array.from({ length: 40 }, (_, i) => ({
        id: `s${i + 1}`,
        number: i + 1,
        status: (Math.random() > 0.6 ? 'occupied' : 'available') as SeatStatus,
    }));
};

const calculateDuration = (departure: Date, arrival: Date): string => {
    const diff = arrival.getTime() - departure.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}ч ${minutes}м`;
};

export const findTrips = (fromCityName: string, toCityName: string, date: Date): Trip[] => {
    if (fromCityName === toCityName) {
        throw new Error("Город отправления и прибытия не могут совпадать.");
    }

    const fromCity = getCityByName(fromCityName);
    const toCity = getCityByName(toCityName);

    if (!fromCity || !toCity) {
        throw new Error("Указанные города не найдены.");
    }

    const trips: Trip[] = [];
    const tripCount = Math.floor(Math.random() * 4) + 2; // 2 to 5 trips

    for (let i = 0; i < tripCount; i++) {
        const departureHour = 6 + i * 3 + Math.floor(Math.random() * 2);
        const durationHours = Math.floor(Math.random() * 5) + 4; // 4 to 8 hours
        const durationMinutes = Math.floor(Math.random() * 60);

        const departureTime = new Date(date);
        departureTime.setHours(departureHour, Math.floor(Math.random() * 60));

        const arrivalTime = new Date(departureTime.getTime() + durationHours * 3600 * 1000 + durationMinutes * 60 * 1000);

        trips.push({
            id: `${fromCity.name[0]}${toCity.name[0]}-${date.toISOString().slice(0, 10)}-${i}`,
            from: fromCity,
            to: toCity,
            departureTime,
            arrivalTime,
            duration: calculateDuration(departureTime, arrivalTime),
            price: Math.floor(Math.random() * 30) + 15, // Price between 15 and 45 EUR
            seats: generateSeats(),
        });
    }

    return trips;
};
