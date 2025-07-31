import { Head, Link } from '@inertiajs/react';

export default function LandingPage({ isPWA }) {
    return (
        <>
            <Head title="Welcome to FoodApp" />
            
            <div className={`min-h-screen ${!isPWA ? 'landing-page' : 'bg-foodapp-primary'}`}>
                {/* Hero Section */}
                <div className="min-h-screen flex items-center justify-center px-4">
                    <div className="text-center text-white max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            🍔 FoodApp
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 opacity-90">
                            Delicious food delivered to your doorstep. 
                            Experience the future of food ordering with our PWA.
                        </p>
                        
                        {/* Install Button - Hidden by default, shown by JS */}
                        <button
                            id="install-button"
                            className="hidden bg-white text-foodapp-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors touch-button mr-4 mb-4"
                        >
                            📱 Install Now
                        </button>
                        
                        {/* App Link */}
                        <Link
                            href="/app"
                            className="inline-block bg-foodapp-secondary text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-yellow-400 transition-colors touch-button mr-4 mb-4"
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
                
                {/* Features Section */}
                <div className="py-20 px-4 bg-white text-gray-900">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-4xl font-bold text-center mb-16">Why Choose FoodApp?</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center p-6">
                                <div className="text-6xl mb-4">⚡</div>
                                <h3 className="text-2xl font-semibold mb-4">Lightning Fast</h3>
                                <p className="text-gray-600">Order your favorite food in seconds with our optimized PWA experience.</p>
                            </div>
                            <div className="text-center p-6">
                                <div className="text-6xl mb-4">📱</div>
                                <h3 className="text-2xl font-semibold mb-4">Native-like Experience</h3>
                                <p className="text-gray-600">Install our PWA for a native app experience that works offline.</p>
                            </div>
                            <div className="text-center p-6">
                                <div className="text-6xl mb-4">🍕</div>
                                <h3 className="text-2xl font-semibold mb-4">Fresh & Delicious</h3>
                                <p className="text-gray-600">Partner with the best restaurants to bring you quality food.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}