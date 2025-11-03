import React, { useState, useEffect, useMemo } from 'react';
import { Booking, BookingStatus } from '../../types';
import { api } from '../../services/api';
import { Card, CardHeader, CardContent, CardTitle, StatCard } from '../../components/UI';
import { DollarSignIcon } from '../../constants';
import { PageTitle, LoadingSpinner } from './components';

export const FinancialsPage: React.FC = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.fetchBookings().then(data => {
            setBookings(data.filter(b => b.status === BookingStatus.Completed || b.status === BookingStatus.Confirmed));
            setLoading(false);
        });
    }, []);

    const totalRevenue = useMemo(() => bookings.reduce((sum, b) => sum + b.payment, 0), [bookings]);
    
    if (loading) return <LoadingSpinner />;

    return (
        <div>
            <PageTitle>Financials</PageTitle>
            <div className="mb-6">
                <StatCard 
                    title="Total Confirmed/Completed Revenue" 
                    value={`$${totalRevenue.toLocaleString()}`}
                    icon={<DollarSignIcon className="h-8 w-8 text-white"/>}
                    color="bg-green-500"
                />
            </div>
            <Card>
                <CardHeader><CardTitle>Transaction History</CardTitle></CardHeader>
                <CardContent>
                    <table className="min-w-full divide-y divide-gray-200">
                       <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Booking ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Amount</th>
                            </tr>
                       </thead>
                       <tbody className="bg-white divide-y divide-gray-200">
                            {bookings.map(booking => (
                                <tr key={booking.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{booking.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{booking.clientName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{booking.eventType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{booking.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold">${booking.payment.toLocaleString()}</td>
                                </tr>
                            ))}
                       </tbody>
                    </table>
                </CardContent>
            </Card>
        </div>
    )
};