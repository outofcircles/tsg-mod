import React from 'react';
import { Card, CardContent, Button } from '../../components/UI';
import { PageSection, SectionTitle } from './components';

export const EventsPage: React.FC = () => {
    const events = [
        {title: "Local Market / Stall Booking", description: "Showcase your products at our vibrant local market. Book a stall today!", image: "https://picsum.photos/600/400?random=market"},
        {title: "Kids Summer Camp", description: "A fun-filled summer camp with activities like arts, crafts, and sports. Register your child now!", image: "https://picsum.photos/600/400?random=camp"}
    ];
    return (
        <PageSection>
            <SectionTitle subtitle="Join our special events or register for our exciting programs.">Our Hosted Events</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {events.map(event => (
                    <Card key={event.title}>
                        <img src={event.image} alt={event.title} className="w-full h-56 object-cover"/>
                        <CardContent>
                            <h3 className="text-2xl font-bold">{event.title}</h3>
                            <p className="mt-2 text-gray-600">{event.description}</p>
                            <Button className="mt-4">Learn More & Register</Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </PageSection>
    );
};