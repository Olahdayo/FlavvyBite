import { Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Navigation({ showInstallButton, onInstallClick }) {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
            isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center space-x-2">
                        <span className="text-3xl">🍔</span>
                        <span className={`text-2xl font-bold transition-colors ${
                            isScrolled ? 'text-foodapp-primary' : 'text-white'
                        }`}>FlavvyBite</span>
                    </div>
                    
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#features" className={`hover:text-foodapp-primary transition-colors ${
                            isScrolled ? 'text-gray-700' : 'text-white'
                        }`}>Features</a>
                        <a href="#how-it-works" className={`hover:text-foodapp-primary transition-colors ${
                            isScrolled ? 'text-gray-700' : 'text-white'
                        }`}>How It Works</a>
                        <a href="#testimonials" className={`hover:text-foodapp-primary transition-colors ${
                            isScrolled ? 'text-gray-700' : 'text-white'
                        }`}>Reviews</a>
                    </div>

                    <div className="flex items-center space-x-4">
                        {showInstallButton && (
                            <button
                                onClick={onInstallClick}
                                className="bg-foodapp-primary text-white px-4 py-2 rounded-full hover:bg-red-600 transition-all transform hover:scale-105 font-semibold"
                            >
                                📱 Install App
                            </button>
                        )}
                        <Link
                            href="/login"
                            className={`px-4 py-2 rounded-full transition-all hover:scale-105 ${
                                isScrolled 
                                    ? 'text-foodapp-primary border border-foodapp-primary hover:bg-foodapp-primary hover:text-white' 
                                    : 'text-white border border-white hover:bg-white hover:text-foodapp-primary'
                            }`}
                        >
                            Login
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}