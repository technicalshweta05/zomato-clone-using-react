// src/components/restaurants-page-components/Collections.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import instaStory from "../../assets/images/insta-story.webp";
import bestPubs from "../../assets/images/best-pubs.webp";
import omakaseBars from "../../assets/images/omakase-bars.webp";
import dineSea from "../../assets/images/dine-sea.webp";
import rooftopDining from "../../assets/images/rooftop-dining.webp";

export default function Collections() {
  const [activeTab, setActiveTab] = useState("Dining Out");

  const tabs = [
    {
      name: "Dining Out",
      icon: "https://b.zmtcdn.com/data/o2_assets/30fa0a844f3ba82073e5f78c65c18b371616149662.png?output-format=webp",
    },
    {
      name: "Delivery",
      icon: "https://b.zmtcdn.com/data/o2_assets/246bbd71fbba420d5996452be3024d351616150055.png?output-format=webp",
    },
    {
      name: "Nightlife",
      icon: "https://b.zmtcdn.com/data/o2_assets/01040767e4943c398e38e3592bb1ba8a1616150142.png?output-format=webp",
    },
  ];

  const collections = [
    {
      id: 1,
      title: "Insta-worthy Spots",
      places: "59 Places",
      image: instaStory,
    },
    {
      id: 2,
      title: "Best pubs & bars",
      places: "54 Places",
      image: bestPubs,
    },
    {
      id: 3,
      title: "Omakase bars",
      places: "8 Places",
      image: omakaseBars,
    },
    {
      id: 4,
      title: "Dine by the sea",
      places: "27 Places",
      image: dineSea,
    },
    {
      id: 5,
      title: "Rooftop dining",
      places: "32 Places",
      image: rooftopDining,
    },
  ];

  return (
    <>
      {/* Breadcrumb + Restaurant Type Tabs */}
      <section className="border-b border-[#e8e8e8]">
        <div className="container mx-auto max-w-[1200px] px-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-[10px] pt-[26px] text-[14px]">
            <Link to="/" className="text-[#696969]">
              Home
            </Link>

            <span className="text-[#b5b5b5]">/</span>

            <span className="text-[#696969]">India</span>

            <span className="text-[#b5b5b5]">/</span>

            <span className="text-[#9c9c9c]">
              Mumbai Restaurants
            </span>
          </div>

          {/* Tabs */}
          <div className="mt-[18px] flex items-center gap-[42px]">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                type="button"
                onClick={() => setActiveTab(tab.name)}
                className={`relative flex items-center gap-[12px] pb-[20px] pt-[8px] ${
                  activeTab === tab.name
                    ? "text-[#ef4f5f]"
                    : "text-[#4f4f4f]"
                }`}
              >
                <div
                  className={`flex h-[74px] w-[74px] items-center justify-center rounded-full ${
                    activeTab === tab.name
                      ? "bg-[#e5f0f1]"
                      : "bg-[#f1f1f1]"
                  }`}
                >
                  <img
                    src={tab.icon}
                    alt={tab.name}
                    className="h-[42px] w-[42px] object-contain"
                  />
                </div>

                <span className="text-[27px] font-medium leading-snug">
                  {tab.name}
                </span>

                {activeTab === tab.name && (
                  <span className="absolute bottom-0 left-0 h-[3px] w-full bg-[#ef4f5f]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="border-b border-[#e8e8e8] py-[22px] pb-[46px]">
        <div className="container mx-auto max-w-[1200px] px-4">
          <h2 className="text-[38px] font-medium leading-snug text-[#1c1c1c]">
            Collections
          </h2>

          <div className="mt-[26px] flex items-center justify-between gap-[20px]">
            <p className="text-[24px] leading-[32px] text-[#4f4f4f]">
              Explore curated lists of top restaurants, cafes, pubs, and bars
              in Mumbai, based on trends
            </p>

            <Link
              to="#"
              className="flex shrink-0 items-center gap-[6px] text-[18px] text-[#ef4f5f]"
            >
              All collections in Mumbai
              <span className="text-[16px]">▶</span>
            </Link>
          </div>

          {/* Collections Swiper */}
          <div className="mt-[14px]">
            <Swiper
              modules={[Navigation]}
              navigation
              spaceBetween={20}
              slidesPerView={4}
              breakpoints={{
                0: {
                  slidesPerView: 1.1,
                  spaceBetween: 14,
                },
                640: {
                  slidesPerView: 2,
                  spaceBetween: 16,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 18,
                },
                1024: {
                  slidesPerView: 4,
                  spaceBetween: 20,
                },
              }}
            >
              {collections.map((item) => (
                <SwiperSlide key={item.id}>
                  <Link
                    to="#"
                    className="group relative block h-[400px] overflow-hidden rounded-[8px]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black via-black/50 to-transparent" />

                    <div className="absolute bottom-[14px] left-[20px]">
                      <h3 className="text-[21px] font-normal leading-snug text-white">
                        {item.title}
                      </h3>

                      <div className="mt-[2px] flex items-center gap-[8px]">
                        <span className="text-[17px] font-medium text-white">
                          {item.places}
                        </span>

                        <span className="text-[12px] text-white">
                          ▶
                        </span>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>
    </>
  );
}