import MobileCard from '@/Components/Mobile/MobileCard';

export default function Features() {
    const features = [
        { icon: '🚚', title: 'Fast Delivery', desc: 'Quick delivery to your door' },
        { icon: '💳', title: 'Easy Payment', desc: 'Multiple payment options' },
        { icon: '⭐', title: 'Top Rated', desc: 'Best restaurants in town' },
    ];

    return (
        <section className="px-4 py-8">
            <div className="max-w-sm mx-auto space-y-4">
                {features.map((feature, index) => (
                    <MobileCard key={index} className="flex items-center space-x-4">
                        <span className="text-2xl">{feature.icon}</span>
                        <div>
                            <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                            <p className="text-sm text-gray-600">{feature.desc}</p>
                        </div>
                    </MobileCard>
                ))}
            </div>
        </section>
    );
}