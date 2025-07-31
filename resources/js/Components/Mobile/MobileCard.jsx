export default function MobileCard({ 
    children, 
    className = '', 
    clickable = false,
    onClick,
    ...props 
}) {
    const baseClasses = 'bg-white rounded-lg shadow-sm p-4';
    const clickableClasses = clickable ? 'touch-button active:bg-gray-50 transition-colors cursor-pointer' : '';

    return (
        <div
            className={`${baseClasses} ${clickableClasses} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </div>
    );
}