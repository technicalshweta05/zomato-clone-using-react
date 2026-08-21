// src/components/restaurants-page-components/FeaturedBanner.jsx

import { FiSliders } from "react-icons/fi";

import featuredBanner from "../../assets/images/featured-banner.avif";

export default function FeaturedBanner() {
  const filters = [
    {
      name: "Filters",
      icon: <FiSliders />,
    },
    {
      name: "Offers",
    },
    {
      name: "Rating: 4.5+",
    },
    {
      name: "Pet friendly",
    },
    {
      name: "Outdoor seating",
    },
    {
      name: "Serves Alcohol",
    },
    {
      name: "Open Now",
    },
  ];

  return (
    <section className="border-b border-[#e8e8e8] py-[28px] pb-[20px]">
      <div className="container mx-auto max-w-[1200px] px-4">
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center gap-[12px]">
          {filters.map((filter) => (
            <button
              key={filter.name}
              className="flex items-center gap-[8px] rounded-[10px] border border-[#d6d6d6] bg-white px-[14px] py-[10px] text-[16px] leading-[20px] text-[#696969] shadow-sm transition hover:bg-[#f8f8f8]"
            >
              {filter.icon && (
                <span className="text-[18px]">
                  {filter.icon}
                </span>
              )}

              {filter.name}
            </button>
          ))}
        </div>

        {/* Featured Banner Image */}
        <div className="mt-[30px] h-[315px] w-full overflow-hidden rounded-[16px] ">
          <img
            src={featuredBanner}
            alt="Get up to 50 percent off on your dining bills"
            className="h-full w-full object-cover object-left"
          />
        </div>
      </div>
    </section>
  );
}