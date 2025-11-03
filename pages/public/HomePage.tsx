import React, { useState, useEffect } from 'react';
import { PastEvent, Testimonial } from '../../types';
import { api } from '../../services/api';
import { Card, CardContent, Button } from '../../components/UI';
import { PageSection, SectionTitle, LoadingSpinner } from './components';

export const HomePage: React.FC = () => {
  const [events, setEvents] = useState<PastEvent[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
        setLoading(true);
        const [eventsData, testimonialsData] = await Promise.all([
            api.fetchPastEvents(),
            api.fetchTestimonials(),
        ]);
        setEvents(eventsData);
        setTestimonials(testimonialsData);
        setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div>
        {/* Hero Section */}
        <div className="relative h-[60vh] md:h-[80vh] bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/1600/900?random=hero')` }}>
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Your Perfect Venue Awaits</h1>
                <p className="mt-4 max-w-2xl text-lg md:text-xl">From weddings to corporate events, we provide a stunning backdrop for your most memorable moments.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Button as="a" href="#/booking" size="lg">Book Venue</Button>
                    <Button as="a" href="#/events" size="lg" variant="secondary">Explore Events</Button>
                </div>
            </div>
        </div>

        {/* Featured Events */}
        <PageSection>
            <SectionTitle subtitle="Discover some of the amazing events we've had the pleasure of hosting.">Featured Events</SectionTitle>
            {loading ? <LoadingSpinner /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.slice(0, 3).map(event => (
                        <Card key={event.id}>
                            <img src={event.imageUrl} alt={event.title} className="w-full h-48 object-cover" />
                            <CardContent>
                                <h3 className="text-xl font-semibold">{event.title}</h3>
                                <p className="text-gray-600 mt-2">{event.caption}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </PageSection>

        {/* Testimonials */}
        <PageSection className="bg-gray-100">
            <SectionTitle subtitle="Don't just take our word for it. Here's what our clients have to say.">Client Testimonials</SectionTitle>
            {loading ? <LoadingSpinner /> : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map(testimonial => (
                        <Card key={testimonial.id}>
                            <CardContent className="flex flex-col items-center text-center">
                                <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-20 h-20 rounded-full mb-4" />
                                <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                                <div className="mt-4 font-semibold text-gray-800">{testimonial.name}</div>
                                <div className="text-sm text-primary-600">{testimonial.eventType}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </PageSection>
    </div>
  );
};