import { useState, useEffect } from 'react';

export default function Testimonials() {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    
    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Food Lover',
            avatar: '👩‍💼',
            rating: 5,
            text: 'FlavvyBite has completely changed how I order food. The delivery is incredibly fast and the food always arrives hot!'
        },
        {
            name: 'Mike Chen',
            role: 'Restaurant Owner',
            avatar: '👨‍🍳',
            rating: 5,
            text: 'As a restaurant owner, FlavvyBite has helped us reach more customers and increase our revenue by 40%!'
        },
        {
            name: 'Alex Rodriguez',
            role: 'Delivery Rider',
            avatar: '🏍️',
            rating: 5,
            text: 'The rider app is so intuitive and the route optimization helps me complete more deliveries efficiently!'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="testimonials" className="py-20 bg-foodapp-primary">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-5xl font-bold text-white mb-16">
                    What Our Community Says
                </h2>

                <div className="relative">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className={`transition-all duration-500 ${
                                index === currentTestimonial 
                                    ? 'opacity-100 transform translate-x-0' 
                                    : 'opacity-0 transform translate-x-full absolute inset-0'
                            }`}
                        >
                            <div className="bg-white rounded-2xl p-8 shadow-2xl">
                                <div className="text-6xl mb-6">{testimonial.avatar}</div>
                                <div className="flex justify-center mb-6">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <span key={i} className="text-2xl text-yellow-400">⭐</span>
                                    ))}
                                </div>
                                <p className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                                    "{testimonial.text}"
                                </p>
                                <div>
                                    <h4 className="text-2xl font-bold text-gray-900">{testimonial.name}</h4>
                                    <p className="text-foodapp-primary font-semibold">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center mt-8 space-x-3">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentTestimonial(index)}
                            className={`w-3 h-3 rounded-full transition-all ${
                                index === currentTestimonial ? 'bg-white' : 'bg-white/50'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}