import React, { useState, useEffect } from 'react';
import { PastEvent } from '../../types';
import { api } from '../../services/api';
import { Card, CardContent } from '../../components/UI';
import { PageSection, SectionTitle, LoadingSpinner } from './components';

export const PortfolioPage: React.FC = () => {
    const [events, setEvents] = useState<PastEvent[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            setLoading(true);
            const data = await api.fetchPastEvents();
            setEvents(data);
            setLoading(false);
        };
        fetchEvents();
    }, []);

    return (
        <PageSection>
            <SectionTitle subtitle="A glimpse into the beautiful memories created at our venue.">Past Events Portfolio</SectionTitle>
            {loading ? <LoadingSpinner/> : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map(event => (
                        <Card key={event.id}>
                            <img src={event.imageUrl} alt={event.title} className="w-full h-56 object-cover" />
                            <CardContent>
                                <span className="text-sm font-semibold text-primary-600">{event.type}</span>
                                <h3 className="text-xl font-bold mt-1">{event.title}</h3>
                                <p className="text-gray-600 mt-2">{event.caption}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </PageSection>
    )
};