// src/components/restaurants-page-components/ExploreOptions.jsx

import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

export default function ExploreOptions() {
  const [openIndex, setOpenIndex] = useState(null);

  const exploreOptions = [
    {
      title: "Popular cuisines near me",
      content:
        "North Indian, Chinese, Italian, Fast Food, Continental, Desserts",
    },
    {
      title: "Popular restaurant types near me",
      content:
        "Restaurants, Cafes, Bars, Bakeries, Fine Dining, Pubs",
    },
    {
      title: "Explore Dining Cities at Zomato",
      content:
        "Mumbai, Delhi NCR, Bengaluru, Pune, Hyderabad, Chennai",
    },
    {
      title: "Restaurants in Popular Locations",
      content:
        "Bandra, Andheri, Lower Parel, Colaba, Powai, Juhu",
    },
    {
      title: "Discover More Fun",
      content:
        "Food events, dining experiences, offers and popular collections",
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="border-t border-[#e8e8e8] py-[45px] pb-[110px]">
      <div className="container mx-auto max-w-[1200px] px-4">
        <h2 className="text-[38px] font-medium leading-snug text-[#1c1c1c]">
          Explore options near me
        </h2>

        <div className="mt-[25px] flex flex-col gap-[24px]">
          {exploreOptions.map((option, index) => (
            <div
              key={option.title}
              className="overflow-hidden rounded-[12px] border border-[#d6d6d6] bg-white"
            >
              <button
                type="button"
                onClick={() => handleToggle(index)}
                className="flex w-full items-center justify-between px-[30px] py-[27px] text-left"
              >
                <span className="text-[26px] leading-[32px] text-[#2d3742]">
                  {option.title}
                </span>

                {openIndex === index ? (
                  <FiChevronUp className="shrink-0 text-[24px] text-[#1c1c1c]" />
                ) : (
                  <FiChevronDown className="shrink-0 text-[24px] text-[#1c1c1c]" />
                )}
              </button>

              {openIndex === index && (
                <div className="border-t border-[#e8e8e8] px-[30px] py-[20px]">
                  <p className="text-[16px] leading-[26px] text-[#696969]">
                    {option.content}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll To Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        className="fixed bottom-[35px] right-[35px] flex h-[86px] w-[86px] items-center justify-center rounded-full bg-[#ef4f5f] text-[35px] text-white shadow-lg transition hover:scale-105"
        aria-label="Scroll to top"
      >
        <FiChevronUp />
      </button>
    </section>
  );
}