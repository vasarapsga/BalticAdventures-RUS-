
import React, { useState, useCallback } from 'react';
import { Trip, Seat, City, SearchParams } from './types';
import { findTrips, CITIES } from './services/mockApiService';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import TripResults from './components/TripResults';
import SeatSelector from './components/SeatSelector';
import BookingConfirmation from './components/BookingConfirmation';
import SuccessView from './components/SuccessView';

type BookingStep = 'SEARCH' | 'RESULTS' | 'SEATS' | 'CONFIRM' | 'SUCCESS';

const App: React.FC = () => {
    const [step, setStep] = useState<BookingStep>('SEARCH');
    const [trips, setTrips] = useState<Trip[]>([]);
    const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
    const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleSearch = useCallback((searchParams: SearchParams) => {
        setIsLoading(true);
        setError(null);
        setTimeout(() => {
            try {
                const results = findTrips(searchParams.from, searchParams.to, new Date(searchParams.date));
                setTrips(results);
                setStep('RESULTS');
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError('An unknown error occurred.');
                }
            } finally {
                setIsLoading(false);
            }
        }, 1000); // Simulate network delay
    }, []);

    const handleSelectTrip = useCallback((trip: Trip) => {
        setSelectedTrip(trip);
        setStep('SEATS');
    }, []);

    const handleSeatsConfirmed = useCallback((seats: Seat[]) => {
        setSelectedSeats(seats);
        setStep('CONFIRM');
    }, []);

    const handleBookingConfirmed = useCallback(() => {
        // Here you would typically process payment
        setStep('SUCCESS');
    }, []);

    const handleGoHome = useCallback(() => {
        setTrips([]);
        setSelectedTrip(null);
        setSelectedSeats([]);
        setError(null);
        setStep('SEARCH');
    }, []);

    const renderStep = () => {
        switch (step) {
            case 'SEARCH':
                return <SearchForm cities={CITIES} onSearch={handleSearch} isLoading={isLoading} error={error} />;
            case 'RESULTS':
                return <TripResults trips={trips} onSelectTrip={handleSelectTrip} onBack={handleGoHome} />;
            case 'SEATS':
                if (!selectedTrip) return null;
                return <SeatSelector trip={selectedTrip} onConfirm={handleSeatsConfirmed} onBack={() => setStep('RESULTS')} />;
            case 'CONFIRM':
                if (!selectedTrip || selectedSeats.length === 0) return null;
                return <BookingConfirmation trip={selectedTrip} seats={selectedSeats} onConfirm={handleBookingConfirmed} onBack={() => setStep('SEATS')} />;
            case 'SUCCESS':
                 if (!selectedTrip || selectedSeats.length === 0) return null;
                return <SuccessView trip={selectedTrip} seats={selectedSeats} onGoHome={handleGoHome} />;
            default:
                return <SearchForm cities={CITIES} onSearch={handleSearch} isLoading={isLoading} error={error} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
            <Header />
            <main className="p-4 sm:p-6 md:p-8 max-w-4xl mx-auto">
                {renderStep()}
            </main>
        </div>
    );
};

export default App;
