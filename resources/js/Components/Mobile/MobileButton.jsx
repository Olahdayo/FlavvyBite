export default function MobileButton({
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    ...props
}) {
    const baseClasses = 'touch-button rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2';
    
    const variants = {
        primary: 'bg-foodapp-primary text-white hover:bg-red-600 focus:ring-red-500',
        secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500',
        outline: 'border-2 border-foodapp-primary text-foodapp-primary hover:bg-foodapp-primary hover:text-white',
    };
    
    const sizes = {
        sm: 'px-3 py-2 text-sm',
        md: 'px-4 py-3 text-base',
        lg: 'px-6 py-4 text-lg',
    };

    return (
        <button
            className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}