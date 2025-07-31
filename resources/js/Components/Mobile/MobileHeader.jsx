export default function MobileHeader({ 
    title, 
    subtitle, 
    leftAction, 
    rightAction,
    className = '' 
}) {
    return (
        <header className={`bg-white shadow-sm px-4 py-4 sticky top-0 z-10 ${className}`}>
            <div className="flex items-center justify-between max-w-sm mx-auto">
                <div className="flex items-center space-x-3">
                    {leftAction}
                    <div>
                        <h1 className="text-xl font-bold text-foodapp-primary">{title}</h1>
                        {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
                    </div>
                </div>
                {rightAction}
            </div>
        </header>
    );
}