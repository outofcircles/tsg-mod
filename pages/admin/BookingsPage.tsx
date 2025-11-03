import React, { useState, useEffect } from 'react';
import { Booking, BookingStatus } from '../../types';
import { api } from '../../services/api';
import { Card, CardContent, Badge, Select } from '../../components/UI';
import { STATUS_COLORS } from '../../constants';
import { PageTitle, LoadingSpinner } from './components';

export const BookingsPage: React.FC = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.fetchBookings().then(data => {
            setBookings(data);
            setLoading(false);
        });
    }, []);

    const handleStatusChange = (bookingId: string, newStatus: BookingStatus) => {
        setBookings(currentBookings => 
            currentBookings.map(b => 
                b.id === bookingId ? { ...b, status: newStatus } : b
            )
        );
        api.updateBookingStatus(bookingId, newStatus);
    };
    
    if (loading) return <LoadingSpinner />;

    return (
        <div>
            <PageTitle>Manage Bookings</PageTitle>
             <Card>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Guests</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {bookings.map(booking => (
                                    <tr key={booking.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{booking.clientName}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">{booking.eventType}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">{booking.date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">{booking.guests}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                             <Badge className={STATUS_COLORS[booking.status]}>{booking.status}</Badge>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <Select 
                                                value={booking.status}
                                                onChange={(e) => handleStatusChange(booking.id, e.target.value as BookingStatus)}
                                                className="text-xs p-1"
                                            >
                                                {Object.values(BookingStatus).map(status => (
                                                    <option key={status} value={status}>{status}</option>
                                                ))}
                                            </Select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};