import React, { useState, useEffect, useMemo } from 'react';
import { Booking, BookingStatus } from '../../types';
import { api } from '../../services/api';
import { Card, CardHeader, CardContent, CardTitle, Badge, StatCard } from '../../components/UI';
import { STATUS_COLORS, UsersIcon, DollarSignIcon, CheckCircleIcon, ClockIcon } from '../../constants';
import { PageTitle, LoadingSpinner } from './components';

export const DashboardPage: React.FC = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.fetchBookings().then(data => {
            setBookings(data);
            setLoading(false);
        });
    }, []);

    const stats = useMemo(() => {
        const totalRevenue = bookings
            .filter(b => b.status === BookingStatus.Completed || b.status === BookingStatus.Confirmed)
            .reduce((sum, b) => sum + b.payment, 0);
        const pendingRequests = bookings.filter(b => b.status === BookingStatus.Pending).length;
        const upcomingEvents = bookings.filter(b => b.status === BookingStatus.Confirmed && new Date(b.date) >= new Date()).length;
        const totalBookings = bookings.length;
        return { totalRevenue, pendingRequests, upcomingEvents, totalBookings };
    }, [bookings]);

    if (loading) return <LoadingSpinner />;

    return (
        <div>
            <PageTitle>Dashboard</PageTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} icon={<DollarSignIcon className="h-6 w-6 text-white"/>} color="bg-green-500" />
                <StatCard title="Total Bookings" value={stats.totalBookings.toString()} icon={<UsersIcon className="h-6 w-6 text-white"/>} color="bg-blue-500" />
                <StatCard title="Upcoming Events" value={stats.upcomingEvents.toString()} icon={<CheckCircleIcon className="h-6 w-6 text-white"/>} color="bg-indigo-500" />
                <StatCard title="Pending Requests" value={stats.pendingRequests.toString()} icon={<ClockIcon className="h-6 w-6 text-white"/>} color="bg-yellow-500" />
            </div>
            
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Recent Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                           <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                           </thead>
                           <tbody className="bg-white divide-y divide-gray-200">
                                {bookings.slice(0, 5).map(booking => (
                                    <tr key={booking.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{booking.clientName}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <Badge className={STATUS_COLORS[booking.status]}>{booking.status}</Badge>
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