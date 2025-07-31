export default function MobileBottomNav({ activeTab, onTabChange, tabs }) {
    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-bottom">
            <div className="flex justify-around max-w-md mx-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`flex flex-col items-center py-2 px-4 touch-button ${
                            activeTab === tab.id ? 'text-foodapp-primary' : 'text-gray-600'
                        }`}
                    >
                        <span className="text-2xl mb-1">{tab.icon}</span>
                        <span className="text-xs">{tab.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}