import { Link } from '@inertiajs/react';

export default function CTA({ showInstallButton, onInstallClick }) {
    return (
        <section className="py-20 bg-gradient-to-r from-foodapp-primary to-foodapp-secondary">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-5xl font-bold text-white mb-6">
                    Ready to Start Your Food Journey?
                </h2>
                <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
                    Join thousands of satisfied customers and experience the future of food delivery today!
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    {showInstallButton && (
                        <button
                            onClick={onInstallClick}
                            className="group bg-white text-foodapp-primary px-8 py-4 rounded-full text-xl font-bold hover:bg-gray-100 transition-all transform hover:scale-110 hover:shadow-2xl flex items-center space-x-3"
                        >
                            <span className="text-2xl group-hover:animate-pulse">📱</span>
                            <span>Get the App</span>
                        </button>
                    )}
                    
                    <Link
                        href="/app"
                        className="group bg-gray-900 text-white px-8 py-4 rounded-full text-xl font-bold hover:bg-gray-800 transition-all transform hover:scale-110 hover:shadow-2xl flex items-center space-x-3"
                    >
                        <span className="text-2xl group-hover:animate-spin">🚀</span>
                        <span>Order Now</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}