import React from 'react';

export const PageTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h1 className="text-2xl font-semibold text-gray-800 mb-6">{children}</h1>
);

export const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
);