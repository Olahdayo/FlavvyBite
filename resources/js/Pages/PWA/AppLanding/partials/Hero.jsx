import MobileButton from '@/Components/Mobile/MobileButton';

export default function Hero() {
    return (
        <section className="px-4 py-8 text-center">
            <div className="max-w-sm mx-auto">
                <div className="text-6xl mb-4">🍔</div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    Welcome to FlavvyBite
                </h1>
                <p className="text-gray-600 mb-6">
                    Order delicious food from your favorite restaurants
                </p>
                <MobileButton size="lg" className="w-full">
                    🚀 Start Ordering
                </MobileButton>
            </div>
        </section>
    );
}