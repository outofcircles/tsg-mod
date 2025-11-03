import React from 'react';

export const PageSection: React.FC<{ children: React.ReactNode; className?: string; }> = ({ children, className = '' }) => (
    <section className={`py-12 md:py-20 ${className}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
);

export const SectionTitle: React.FC<{ children: React.ReactNode; subtitle?: string }> = ({ children, subtitle }) => (
    <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">{children}</h2>
        {subtitle && <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">{subtitle}</p>}
    </div>
);

export const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
);