import React, { useState, useEffect } from 'react';
import { StallRegistration, CampRegistration } from '../../types';
import { api } from '../../services/api';
import { Card, CardHeader, CardContent, CardTitle, Badge } from '../../components/UI';
import { PageTitle, LoadingSpinner } from './components';

export const EventRegistrationsPage: React.FC = () => {
    const [stalls, setStalls] = useState<StallRegistration[]>([]);
    const [camps, setCamps] = useState<CampRegistration[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([api.fetchStalls(), api.fetchCamps()]).then(([stallsData, campsData]) => {
            setStalls(stallsData);
            setCamps(campsData);
            setLoading(false);
        });
    }, []);

    if (loading) return <LoadingSpinner />;
    
    return (
        <div>
            <PageTitle>Event Registrations</PageTitle>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader><CardTitle>Stall Registrations</CardTitle></CardHeader>
                    <CardContent>
                        <table className="min-w-full divide-y divide-gray-200">
                           <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Vendor</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Size</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Payment</th>
                                </tr>
                           </thead>
                           <tbody className="bg-white divide-y divide-gray-200">
                                {stalls.map(stall => (
                                    <tr key={stall.id}>
                                        <td className="px-4 py-2 whitespace-nowrap text-sm">{stall.vendorName}</td>
                                        <td className="px-4 py-2 whitespace-nowrap text-sm">{stall.stallSize}</td>
                                        <td className="px-4 py-2 whitespace-nowrap text-sm">
                                            <Badge className={stall.paymentStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>{stall.paymentStatus}</Badge>
                                        </td>
                                    </tr>
                                ))}
                           </tbody>
                        </table>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Summer Camp Registrations</CardTitle></CardHeader>
                     <CardContent>
                        <table className="min-w-full divide-y divide-gray-200">
                           <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Child Name</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Age</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Payment</th>
                                </tr>
                           </thead>
                           <tbody className="bg-white divide-y divide-gray-200">
                                {camps.map(camp => (
                                    <tr key={camp.id}>
                                        <td className="px-4 py-2 whitespace-nowrap text-sm">{camp.childName}</td>
                                        <td className="px-4 py-2 whitespace-nowrap text-sm">{camp.age}</td>
                                        <td className="px-4 py-2 whitespace-nowrap text-sm">
                                            <Badge className={camp.paymentStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>{camp.paymentStatus}</Badge>
                                        </td>
                                    </tr>
                                ))}
                           </tbody>
                        </table>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
};