import { Head } from '@inertiajs/react';
import Hero from './partials/Hero';
import Features from './partials/Features';
import Navigation from './partials/Navigation';

export default function AppLanding({ isPWA }) {
    return (
        <>
            <Head title="FlavvyBite - Order Food" />
            
            <div className="mobile-app min-h-screen bg-gray-50">
                <Navigation />
                <Hero />
                <Features />
            </div>
        </>
    );
}