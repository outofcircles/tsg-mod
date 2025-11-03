import React, { useState, useMemo, useEffect } from 'react';
import { Booking } from '../../types';
import { api } from '../../services/api';
import { Card, CardContent, Button, Input, Textarea } from '../../components/UI';
import { PageSection, SectionTitle, LoadingSpinner } from './components';

const Calendar: React.FC<{ bookings: Booking[]; selectedDate: Date; onDateChange: (date: Date) => void; }> = ({ bookings, selectedDate, onDateChange }) => {
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

    const bookedDates = useMemo(() => new Set(bookings.map(b => b.date)), [bookings]);

    const today = new Date();
    today.setHours(0,0,0,0);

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

    const dayClass = (day: Date | null) => {
        if (!day) return "invisible";
        let classes = "w-10 h-10 flex items-center justify-center rounded-full transition-colors ";
        const dayStr = day.toISOString().split('T')[0];

        if (day.getTime() === selectedDate.getTime()) classes += "bg-primary-600 text-white ";
        else if (bookedDates.has(dayStr)) classes += "bg-red-200 text-red-800 cursor-not-allowed ";
        else if (day.getTime() === today.getTime()) classes += "bg-primary-100 text-primary-700 ";
        else classes += "hover:bg-gray-100 cursor-pointer ";
        
        return classes;
    }

    return (
        <Card>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <button onClick={() => changeMonth(-1)}>&lt;</button>
                    <div className="font-bold">{new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}</div>
                    <button onClick={() => changeMonth(1)}>&gt;</button>
                </div>
                <div className="grid grid-cols-7 text-center text-sm text-gray-500">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
                </div>
                <div className="grid grid-cols-7 mt-2 text-center">
                    {calendarDays.map((day, i) => (
                        <div key={i} className="p-1">
                            <div className={dayClass(day)} onClick={() => day && !bookedDates.has(day.toISOString().split('T')[0]) && onDateChange(day)}>
                                {day?.getDate()}
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export const BookingPage: React.FC = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [formSubmitted, setFormSubmitted] = useState(false);

    useEffect(() => {
        const fetchBookingsData = async () => {
            setLoading(true);
            const data = await api.fetchBookings();
            setBookings(data);
            setLoading(false);
        };
        fetchBookingsData();
    }, []);

    const handleDateChange = (date: Date) => {
        setSelectedDate(date);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const bookingRequest = {
            clientName: formData.get('name') as string,
            clientEmail: formData.get('email') as string,
            eventType: formData.get('eventType') as string,
            date: formData.get('date') as string,
            time: formData.get('time') as string,
            guests: Number(formData.get('guests')),
            notes: formData.get('notes') as string,
        };
        await api.submitBookingRequest(bookingRequest);
        setFormSubmitted(true);
        // Optionally refetch bookings to show the new pending one
        api.fetchBookings().then(setBookings);
    };

    return (
        <PageSection>
            <SectionTitle subtitle="Check our availability and send us a request for your event.">Book Our Venue</SectionTitle>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                    <h3 className="text-xl font-semibold mb-4">Availability Calendar</h3>
                    {loading ? <LoadingSpinner/> : <Calendar bookings={bookings} selectedDate={selectedDate} onDateChange={handleDateChange} />}
                    <p className="text-sm mt-4 text-gray-600"><span className="inline-block w-3 h-3 rounded-full bg-red-200 mr-2"></span>Booked Dates</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-4">Booking Request Form</h3>
                    {formSubmitted ? (
                         <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-md" role="alert">
                            <p className="font-bold">Request Submitted!</p>
                            <p>Thank you for your interest. We will review your request and get back to you shortly.</p>
                        </div>
                    ) : (
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <Input name="name" type="text" placeholder="Your Name" required/>
                            <Input name="email" type="email" placeholder="Your Email" required/>
                            <Input name="eventType" type="text" placeholder="Event Type (e.g., Wedding)" required/>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input name="date" type="date" value={selectedDate.toISOString().split('T')[0]} onChange={(e) => handleDateChange(new Date(e.target.value))} required/>
                                <Input name="time" type="time" required/>
                            </div>
                            <Input name="guests" type="number" placeholder="Number of Guests" required/>
                            <Textarea name="notes" placeholder="Additional requirements (decoration, catering, etc.)" rows={4}/>
                            <Button type="submit" className="w-full">Submit Request</Button>
                        </form>
                    )}
                </div>
            </div>
        </PageSection>
    );
};