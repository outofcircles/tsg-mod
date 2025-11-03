import React, { useState, useEffect, useMemo } from 'react';
import { Booking } from '../../types';
import { api } from '../../services/api';
import { Card, CardHeader, CardContent, CardTitle } from '../../components/UI';
import { STATUS_COLORS } from '../../constants';
import { PageTitle, LoadingSpinner } from './components';

export const CalendarPage: React.FC = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

    useEffect(() => {
        api.fetchBookings().then(data => {
            setBookings(data);
            setLoading(false);
        });
    }, []);

    const bookingsByDate = useMemo(() => {
        return bookings.reduce((acc, booking) => {
            (acc[booking.date] = acc[booking.date] || []).push(booking);
            return acc;
        }, {} as Record<string, Booking[]>);
    }, [bookings]);

    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const calendarDays = Array.from({ length: firstDayOfMonth + daysInMonth }, (_, i) => {
        if (i < firstDayOfMonth) return null;
        const day = i - firstDayOfMonth + 1;
        return new Date(currentYear, currentMonth, day);
    });

    const changeMonth = (delta: number) => {
        const newDate = new Date(currentYear, currentMonth + delta);
        setCurrentMonth(newDate.getMonth());
        setCurrentYear(newDate.getFullYear());
    }

    if (loading) return <LoadingSpinner />;

    return (
        <div>
            <PageTitle>Event Calendar</PageTitle>
             <Card>
                <CardHeader className="flex justify-between items-center">
                    <button onClick={() => changeMonth(-1)} className="p-2 rounded-md hover:bg-gray-100">&lt;</button>
                    <CardTitle>{new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}</CardTitle>
                    <button onClick={() => changeMonth(1)} className="p-2 rounded-md hover:bg-gray-100">&gt;</button>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="grid grid-cols-7 text-center font-semibold text-gray-600 border-b">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="py-2">{d}</div>)}
                    </div>
                    <div className="grid grid-cols-7">
                       {calendarDays.map((day, i) => {
                           const dayStr = day?.toISOString().split('T')[0];
                           const dayBookings = dayStr ? bookingsByDate[dayStr] : [];
                           return (
                                <div key={i} className={`border-t border-r p-2 h-28 overflow-y-auto ${!day ? 'bg-gray-50' : ''} ${i % 7 === 0 ? 'border-l' : ''}`}>
                                    <div className="font-semibold text-sm text-gray-700">{day?.getDate()}</div>
                                    {dayBookings?.map(b => (
                                        <div key={b.id} className={`text-xs p-1 rounded-md mt-1 truncate ${STATUS_COLORS[b.status]}`}>
                                            {b.eventType}
                                        </div>
                                    ))}
                               </div>
                           )
                       })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};