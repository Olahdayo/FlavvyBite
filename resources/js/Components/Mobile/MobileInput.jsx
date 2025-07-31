export default function MobileInput({
    label,
    error,
    className = '',
    ...props
}) {
    return (
        <div className="mb-4">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    {label}
                </label>
            )}
            <input
                className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-foodapp-primary focus:border-transparent text-base ${
                    error ? 'border-red-500' : ''
                } ${className}`}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}