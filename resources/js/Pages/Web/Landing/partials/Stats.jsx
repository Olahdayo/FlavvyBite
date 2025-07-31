import { useEffect, useState } from 'react';

export default function Stats() {
    const [counts, setCounts] = useState({ restaurants: 0, orders: 0, riders: 0, cities: 0 });
    const finalCounts = { restaurants: 500, orders: 10000, riders: 200, cities: 25 };

    useEffect(() => {
        const duration = 2000;
        const steps = 60;
        const stepTime = duration / steps;

        const counters = Object.keys(finalCounts).map(key => {
            const increment = finalCounts[key] / steps;
            let current = 0;
            
            return setInterval(() => {
                current += increment;
                if (current >= finalCounts[key]) {
                    current = finalCounts[key];
                    clearInterval(counters.find(c => c === counters[Object.keys(finalCounts).indexOf(key)]));
                }
                setCounts(prev => ({ ...prev, [key]: Math.floor(current) }));
            }, stepTime);
        });

        return () => counters.forEach(clearInterval);
    }, []);

    const stats = [
        { icon: '🏪', label: 'Partner Restaurants', value: counts.restaurants, suffix: '+' },
        { icon: '📦', label: 'Orders Delivered', value: counts.orders, suffix: '+' },
        { icon: '🏍️', label: 'Active Riders', value: counts.riders, suffix: '+' },
        { icon: '🌍', label: 'Cities Served', value: counts.cities, suffix: '+' }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center group">
                            <div className="text-5xl mb-4 group-hover:animate-bounce">{stat.icon}</div>
                            <div className="text-4xl font-bold text-foodapp-primary mb-2">
                                {stat.value.toLocaleString()}{stat.suffix}
                            </div>
                            <div className="text-gray-600 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}