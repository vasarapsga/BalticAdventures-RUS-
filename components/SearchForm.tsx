
import React, { useState } from 'react';
import { City, SearchParams } from '../types';

interface SearchFormProps {
    cities: City[];
    onSearch: (params: SearchParams) => void;
    isLoading: boolean;
    error: string | null;
}

const SearchForm: React.FC<SearchFormProps> = ({ cities, onSearch, isLoading, error }) => {
    const [from, setFrom] = useState<string>(cities[0]?.name || '');
    const [to, setTo] = useState<string>(cities[1]?.name || '');
    const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch({ from, to, date });
    };

    const handleSwap = () => {
        setFrom(to);
        setTo(from);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-center text-slate-700">Найти билет на автобус</h2>
            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-4" role="alert">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-2">
                    <div className="w-full md:w-5/12">
                        <label htmlFor="from" className="block text-sm font-medium text-slate-600 mb-1">Откуда</label>
                        <select id="from" value={from} onChange={(e) => setFrom(e.target.value)} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition">
                            {cities.map(city => <option key={city.name} value={city.name}>{city.name}</option>)}
                        </select>
                    </div>

                    <div className="pt-6">
                        <button type="button" onClick={handleSwap} className="p-2 rounded-full bg-slate-100 hover:bg-sky-100 text-slate-600 hover:text-sky-600 transition transform hover:rotate-180">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                            </svg>
                        </button>
                    </div>

                    <div className="w-full md:w-5/12">
                        <label htmlFor="to" className="block text-sm font-medium text-slate-600 mb-1">Куда</label>
                        <select id="to" value={to} onChange={(e) => setTo(e.target.value)} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition">
                             {cities.map(city => <option key={city.name} value={city.name}>{city.name}</option>)}
                        </select>
                    </div>
                    
                    <div className="w-full md:flex-1">
                        <label htmlFor="date" className="block text-sm font-medium text-slate-600 mb-1">Дата</label>
                        <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition" />
                    </div>
                </div>

                <button type="submit" disabled={isLoading} className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-300 transition-all duration-300 ease-in-out disabled:bg-slate-400 flex items-center justify-center">
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Поиск...
                        </>
                    ) : 'Найти билеты'}
                </button>
            </form>
        </div>
    );
};

export default SearchForm;
