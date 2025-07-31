import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Hero({ showInstallButton, onInstallClick }) {
    const [currentFood, setCurrentFood] = useState(0);
    const foods = ['🍕', '🍔', '🍜', '🌮', '🍣', '🥗'];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentFood((prev) => (prev + 1) % foods.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-foodapp-primary via-red-500 to-foodapp-secondary">
                <div className="absolute inset-0 bg-black/20"></div>
            </div>
            
            {/* Floating Food Icons */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 4}s`
                        }}
                    >
                        <span className="text-2xl opacity-20">
                            {foods[Math.floor(Math.random() * foods.length)]}
                        </span>
                    </div>
                ))}
            </div>

            <div className="relative z-10 text-center text-white max-w-6xl mx-auto px-4">
                {/* Main Hero Content */}
                <div className="mb-8">
                    <div className="text-8xl mb-6 animate-bounce-slow">
                        {foods[currentFood]}
                    </div>
                    <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in-up">
                        Flavvy<span className="text-foodapp-secondary">Bite</span>
                    </h1>
                    <p className="text-xl md:text-3xl mb-8 opacity-90 animate-fade-in-up animation-delay-300">
                        Connecting <span className="text-foodapp-secondary font-semibold">Local Restaurants</span>, 
                        <span className="text-yellow-300 font-semibold"> Hungry People</span>, and 
                        <span className="text-green-300 font-semibold"> Fast Riders</span>
                    </p>
                    <p className="text-lg md:text-xl mb-12 opacity-80 animate-fade-in-up animation-delay-500">
                        Experience the future of food delivery with lightning-fast service and amazing flavors
                    </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up animation-delay-700">
                    {showInstallButton && (
                        <button
                            onClick={onInstallClick}
                            className="group bg-white text-foodapp-primary px-8 py-4 rounded-full text-xl font-bold hover:bg-gray-100 transition-all transform hover:scale-110 hover:shadow-2xl flex items-center space-x-3"
                        >
                            <span className="text-2xl group-hover:animate-pulse">📱</span>
                            <span>Install App Now</span>
                        </button>
                    )}
                    
                    <Link
                        href="/app"
                        className="group bg-foodapp-secondary text-gray-900 px-8 py-4 rounded-full text-xl font-bold hover:bg-yellow-400 transition-all transform hover:scale-110 hover:shadow-2xl flex items-center space-x-3"
                    >
                        <span className="text-2xl group-hover:animate-spin">🚀</span>
                        <span>Launch Web App</span>
                    </Link>
                    
                    <Link
                        href="/register"
                        className="group border-2 border-white text-white px-8 py-4 rounded-full text-xl font-bold hover:bg-white hover:text-foodapp-primary transition-all transform hover:scale-110 hover:shadow-2xl flex items-center space-x-3"
                    >
                        <span className="text-2xl group-hover:animate-bounce">👨‍🍳</span>
                        <span>Join as Partner</span>
                    </Link>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}