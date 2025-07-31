import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import Hero from './partials/Hero';
import Features from './partials/Features';
import HowItWorks from './partials/HowItWorks';
import Stats from './partials/Stats';
import Testimonials from './partials/Testimonials';
import CTA from './partials/CTA';
import Navigation from './partials/Navigation';

export default function Landing({ isPWA }) {
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [showInstallButton, setShowInstallButton] = useState(false);

    useEffect(() => {
        const handleBeforeInstallPrompt = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setShowInstallButton(true);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') console.log('PWA installed!');
        setDeferredPrompt(null);
        setShowInstallButton(false);
    };

    return (
        <>
            <Head title="FlavvyBite - Connect. Order. Deliver." />
            
            <div className="landing-page min-h-screen overflow-x-hidden">
                <Navigation showInstallButton={showInstallButton} onInstallClick={handleInstallClick} />
                <Hero showInstallButton={showInstallButton} onInstallClick={handleInstallClick} />
                <Stats />
                <Features />
                <HowItWorks />
                <Testimonials />
                <CTA showInstallButton={showInstallButton} onInstallClick={handleInstallClick} />
            </div>
        </>
    );
}