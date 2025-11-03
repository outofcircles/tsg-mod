import React from 'react';
import { Button, Input, Textarea } from '../../components/UI';
import { MapPinIcon, PhoneIcon, MailIcon } from '../../constants';
import { PageSection, SectionTitle } from './components';

export const ContactPage: React.FC = () => (
    <PageSection>
        <SectionTitle subtitle="We'd love to hear from you. Reach out with any questions or inquiries.">Contact Us</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                 <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Your message has been sent!'); }}>
                    <Input type="text" placeholder="Your Name" required/>
                    <Input type="email" placeholder="Your Email" required/>
                    <Textarea placeholder="Your Message" rows={5} required/>
                    <Button type="submit">Send Message</Button>
                </form>
            </div>
            <div className="space-y-6">
                <div className="flex items-start gap-4">
                    <MapPinIcon className="h-6 w-6 text-primary-600 mt-1"/>
                    <div>
                        <h4 className="font-semibold">Our Address</h4>
                        <p className="text-gray-600">123 Event Lane, Celebration City, 12345</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <PhoneIcon className="h-6 w-6 text-primary-600 mt-1"/>
                    <div>
                        <h4 className="font-semibold">Call Us</h4>
                        <p className="text-gray-600">(123) 456-7890</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <MailIcon className="h-6 w-6 text-primary-600 mt-1"/>
                    <div>
                        <h4 className="font-semibold">Email Us</h4>
                        <p className="text-gray-600">contact@thesoulgarden.com</p>
                    </div>
                </div>
                <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden bg-gray-200">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.225575381836!2d144.9537353159042!3d-37.81720997975195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sFederation%20Square!5e0!3m2!1sen!2sau!4v1620286345678!5m2!1sen!2sau" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy"></iframe>
                </div>
            </div>
        </div>
    </PageSection>
);