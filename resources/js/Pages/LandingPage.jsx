import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function LandingPage({ isPWA }) {
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [showInstallButton, setShowInstallButton] = useState(false);

    useEffect(() => {
        const handleBeforeInstallPrompt = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setShowInstallButton(true);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        
        if (outcome === 'accepted') {
            console.log('User accepted the install prompt');
        }
        
        setDeferredPrompt(null);
        setShowInstallButton(false);
    };

    return (
        <>
            <Head title="Welcome to FlavvyBite" />
            
            <div className={`min-h-screen ${!isPWA ? 'landing-page' : 'bg-foodapp-primary'}`}>
                {/* Hero Section */}
                <div className="min-h-screen flex items-center justify-center px-4">
                    <div className="text-center text-white max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            🍔 FlavvyBite
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 opacity-90">
                            Delicious food delivered to your doorstep. 
                            Experience the future of food ordering with our PWA.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            {/* Install Button - Show when available */}
                            {showInstallButton && (
                                <button
                                    onClick={handleInstallClick}
                                    className="bg-white text-foodapp-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors touch-button"
                                >
                                    📱 Install App
                                </button>
                            )}
                            
                            {/* App Link */}
                            <Link
                                href="/app"
                                className="inline-block bg-foodapp-secondary text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-yellow-400 transition-colors touch-button"
                            >
                                🚀 Launch App
                            </Link>
                            
                            {/* Login Link */}
                            <Link
                                href="/login"
                                className="inline-block border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-foodapp-primary transition-colors touch-button"
                            >
                                👤 Login
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}