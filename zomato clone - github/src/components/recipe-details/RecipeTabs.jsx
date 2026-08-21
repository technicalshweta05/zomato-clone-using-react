// src/components/recipe-details/RecipeTabs.jsx

const RecipeTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    "Overview",
    "Order Online",
    "Reviews",
    "Photos",
    "Menu",
    "Book a Table",
  ];

  return (
    <div className="border-b border-[#e8e8e8]">
      <div className="max-w-[1200px] mx-auto px-[16px]">
        <div className="flex items-center gap-[40px] overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative whitespace-nowrap py-[18px] text-[16px] transition-all ${
                activeTab === tab
                  ? "text-[#ef4f5f]"
                  : "text-[#696969]"
              }`}
            >
              {tab}

              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ef4f5f]" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipeTabs;