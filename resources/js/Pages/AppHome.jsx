import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function AppHome({ isPWA }) {
    const [activeTab, setActiveTab] = useState('menu');

    // Sample menu items
    const menuItems = [
        { id: 1, name: 'Burger Deluxe', price: '$12.99', image: '🍔', category: 'Burgers' },
        { id: 2, name: 'Margherita Pizza', price: '$15.99', image: '🍕', category: 'Pizza' },
        { id: 3, name: 'Caesar Salad', price: '$8.99', image: '🥗', category: 'Salads' },
        { id: 4, name: 'Chicken Wings', price: '$10.99', image: '🍗', category: 'Appetizers' },
        { id: 5, name: 'Chocolate Cake', price: '$6.99', image: '🍰', category: 'Desserts' },
        { id: 6, name: 'Fresh Smoothie', price: '$4.99', image: '🥤', category: 'Drinks' },
    ];

    if (!isPWA) {
        return (
            <>
                <Head title="FoodApp - Mobile Experience" />
                <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
                    <div className="text-center max-w-md mx-auto">
                        <div className="text-6xl mb-6">📱</div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            Install FoodApp
                        </h1>
                        <p className="text-gray-600 mb-8">
                            For the best experience, install our PWA or visit our landing page.
                        </p>
                        <Link
                            href="/"
                            className="inline-block bg-foodapp-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                        >
                            ← Back to Landing Page
                        </Link>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Head title="FoodApp - Order Now" />
            
            <div className="mobile-app min-h-screen bg-gray-100 pb-20">
                {/* Header */}
                <div className="bg-white shadow-sm px-4 py-4 sticky top-0 z-10">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold text-foodapp-primary">🍔 FoodApp</h1>
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">📍 Downtown</span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="px-4 py-6">
                    {activeTab === 'menu' && (
                        <>
                            <h2 className="text-xl font-semibold mb-4">Popular Items</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {menuItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="bg-white rounded-lg shadow-md overflow-hidden touch-button active:bg-gray-50 transition-colors"
                                    >
                                        <div className="p-4">
                                            <div className="text-4xl text-center mb-2">{item.image}</div>
                                            <h3 className="font-semibold text-sm mb-1 text-center">{item.name}</h3>
                                            <p className="text-xs text-gray-600 text-center mb-2">{item.category}</p>
                                            <p className="text-foodapp-primary font-bold text-center">{item.price}</p>
                                        </div>
                                        <button className="w-full bg-foodapp-primary text-white py-2 text-sm font-semibold hover:bg-red-600 transition-colors">
                                            Add to Cart
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {activeTab === 'cart' && (
                        <div className="text-center py-20">
                            <div className="text-6xl mb-4">🛒</div>
                            <h2 className="text-xl font-semibold mb-2">Your Cart is Empty</h2>
                            <p className="text-gray-600">Add some delicious items to get started!</p>
                        </div>
                    )}

                    {activeTab === 'profile' && (
                        <div className="text-center py-20">
                            <div className="text-6xl mb-4">👤</div>
                            <h2 className="text-xl font-semibold mb-2">Profile</h2>
                            <p className="text-gray-600">Sign in to access your profile and order history.</p>
                            <Link
                                href="/login"
                                className="inline-block mt-4 bg-foodapp-primary text-white px-6 py-2 rounded-lg font-semibold"
                            >
                                Sign In
                            </Link>
                        </div>
                    )}
                </div>

                {/* Bottom Navigation */}
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
                    <div className="flex justify-around max-w-md mx-auto">
                        <button
                            onClick={() => setActiveTab('menu')}
                            className={`flex flex-col items-center py-2 px-4 touch-button ${
                                activeTab === 'menu' ? 'text-foodapp-primary' : 'text-gray-600'
                            }`}
                        >
                            <span className="text-2xl mb-1">🍔</span>
                            <span className="text-xs">Menu</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('cart')}
                            className={`flex flex-col items-center py-2 px-4 touch-button ${
                                activeTab === 'cart' ? 'text-foodapp-primary' : 'text-gray-600'
                            }`}
                        >
                            <span className="text-2xl mb-1">🛒</span>
                            <span className="text-xs">Cart</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`flex flex-col items-center py-2 px-4 touch-button ${
                                activeTab === 'profile' ? 'text-foodapp-primary' : 'text-gray-600'
                            }`}
                        >
                            <span className="text-2xl mb-1">👤</span>
                            <span className="text-xs">Profile</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}