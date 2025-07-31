import { Link } from '@inertiajs/react';

export default function Navigation() {
    return (
        <nav className="bg-white shadow-sm px-4 py-3 sticky top-0 z-50">
            <div className="flex items-center justify-between max-w-sm mx-auto">
                <h2 className="text-lg font-bold text-foodapp-primary">FlavvyBite</h2>
                <button className="p-2 touch-button">
                    <span className="text-xl">☰</span>
                </button>
            </div>
        </nav>
    );
}