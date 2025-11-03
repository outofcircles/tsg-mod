import React from 'react';
import { Button } from '../../components/UI';
import { PageSection, SectionTitle } from './components';

export const VenuePage: React.FC = () => {
    const amenities = ['Free Parking', 'Commercial Kitchen', 'Professional Stage', 'Green Rooms', 'High-Speed Wi-Fi', 'AV Equipment'];
    return (
        <div>
            <PageSection>
                <SectionTitle subtitle="Explore our versatile and elegant space, perfect for any occasion.">Our Venue</SectionTitle>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    <div className="lg:col-span-3">
                        <img src="https://picsum.photos/1200/800?random=venue" alt="Main Venue" className="rounded-lg shadow-lg w-full h-auto object-cover"/>
                    </div>
                    <div className="lg:col-span-2">
                        <h3 className="text-2xl font-bold text-gray-800">Venue Specifications</h3>
                        <ul className="mt-4 space-y-2 text-gray-600">
                            <li><strong>Area:</strong> 5,000 sq ft</li>
                            <li><strong>Capacity:</strong> Up to 300 guests</li>
                            <li><strong>Event Types:</strong> Weddings, Corporate, Parties, Cultural</li>
                        </ul>
                        <h3 className="text-2xl font-bold text-gray-800 mt-8">Amenities</h3>
                        <div className="mt-4 grid grid-cols-2 gap-4">
                            {amenities.map(amenity => <div key={amenity} className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>{amenity}</div>)}
                        </div>
                        <Button as="a" href="brochure.pdf" download className="mt-8">Download Brochure</Button>
                    </div>
                </div>
            </PageSection>
        </div>
    );
};