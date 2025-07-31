export default function HowItWorks() {
    const steps = [
        {
            step: '01',
            icon: '📱',
            title: 'Browse & Order',
            description: 'Explore local restaurants and place your order with just a few taps',
            color: 'text-blue-500'
        },
        {
            step: '02',
            icon: '👨‍🍳',
            title: 'Restaurant Prepares',
            description: 'Your favorite restaurant starts preparing your delicious meal',
            color: 'text-green-500'
        },
        {
            step: '03',
            icon: '🏍️',
            title: 'Rider Picks Up',
            description: 'Our fastest rider picks up your order and heads your way',
            color: 'text-yellow-500'
        },
        {
            step: '04',
            icon: '🎉',
            title: 'Enjoy Your Meal',
            description: 'Receive your hot, fresh meal and enjoy every bite!',
            color: 'text-red-500'
        }
    ];

    return (
        <section id="how-it-works" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold text-gray-900 mb-6">
                        How It <span className="text-foodapp-primary">Works</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Simple, fast, and delicious - getting your favorite food has never been easier
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="relative group">
                            {/* Connection Line */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-foodapp-primary to-foodapp-secondary transform translate-x-4 z-0">
                                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-foodapp-secondary rounded-full animate-pulse"></div>
                                </div>
                            )}
                            
                            <div className="relative z-10 text-center bg-white rounded-2xl p-8 shadow-lg group-hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                                <div className="relative mb-6">
                                    <div className="text-6xl mb-4 group-hover:animate-bounce">{step.icon}</div>
                                    <div className={`text-8xl font-bold opacity-10 absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4 ${step.color}`}>
                                        {step.step}
                                    </div>
                                </div>
                                
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-foodapp-primary transition-colors">
                                    {step.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}