export default function Features() {
    const features = [
        {
            icon: '⚡',
            title: 'Lightning Fast Delivery',
            description: 'Get your food delivered in under 30 minutes with our optimized routing system',
            color: 'from-yellow-400 to-orange-500'
        },
        {
            icon: '🎯',
            title: 'Smart Matching',
            description: 'AI-powered system connects you with the best restaurants and fastest riders',
            color: 'from-blue-400 to-purple-500'
        },
        {
            icon: '💳',
            title: 'Secure Payments',
            description: 'Multiple payment options with bank-level security and instant processing',
            color: 'from-green-400 to-blue-500'
        },
        {
            icon: '📱',
            title: 'Progressive Web App',
            description: 'Install our PWA for native app experience without app store downloads',
            color: 'from-pink-400 to-red-500'
        },
        {
            icon: '🌟',
            title: 'Quality Assurance',
            description: 'Real-time quality monitoring and customer feedback system',
            color: 'from-purple-400 to-pink-500'
        },
        {
            icon: '🚀',
            title: 'Real-time Tracking',
            description: 'Track your order from kitchen to doorstep with live GPS updates',
            color: 'from-indigo-400 to-purple-500'
        }
    ];

    return (
        <section id="features" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold text-gray-900 mb-6">
                        Why Choose <span className="text-foodapp-primary">FlavvyBite</span>?
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        We're revolutionizing food delivery with cutting-edge technology and unmatched service
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                            
                            <div className="relative z-10">
                                <div className="text-5xl mb-6 group-hover:animate-pulse">{feature.icon}</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-foodapp-primary transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}