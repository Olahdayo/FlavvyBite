import { useEffect } from 'react';

export default function MobileModal({ 
    isOpen, 
    onClose, 
    title, 
    children,
    showCloseButton = true 
}) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
            <div 
                className="fixed inset-0 bg-black bg-opacity-50"
                onClick={onClose}
            />
            <div className="relative bg-white w-full max-w-sm mx-4 rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-hidden">
                {title && (
                    <div className="flex items-center justify-between p-4 border-b">
                        <h3 className="text-lg font-semibold">{title}</h3>
                        {showCloseButton && (
                            <button 
                                onClick={onClose}
                                className="p-2 touch-button text-gray-500"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                )}
                <div className="p-4 overflow-y-auto max-h-[calc(90vh-80px)]">
                    {children}
                </div>
            </div>
        </div>
    );
}