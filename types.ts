
export interface City {
    name: string;
    country: string;
}

export type SeatStatus = 'available' | 'occupied' | 'selected';

export interface Seat {
    id: string;
    number: number;
    status: SeatStatus;
}

export interface Trip {
    id: string;
    from: City;
    to: City;
    departureTime: Date;
    arrivalTime: Date;
    duration: string;
    price: number;
    seats: Seat[];
}

export interface SearchParams {
    from: string;
    to: string;
    date: string;
}
