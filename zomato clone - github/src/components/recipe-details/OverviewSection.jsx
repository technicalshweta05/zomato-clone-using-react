import { useState } from "react";
import {
  FaCheckCircle,
  FaCopy,
  FaMapMarkerAlt,
  FaChevronRight,
  FaStar,
  FaHeart,
  FaCommentAlt,
  FaShare,
} from "react-icons/fa";

const OverviewSection = ({ recipe }) => {
  const [activeTab, setActiveTab] = useState("Overview");

  const tabs = [
    "Overview",
    "Order Online",
    "Reviews",
    "Photos",
    "Menu",
    "Book a Table",
  ];

  const cuisines = recipe.tags || [];

  const moreInfo = [
    "Breakfast",
    "Dinner",
    "Lunch",
    "Home delivery",
    "Takeaway available",
    "Less noisy",
    "Outdoor seating",
    "Vegetarian friendly",
    "Kid friendly",
    "Wifi",
    "Family friendly",
    "All day breakfast",
  ];

  const photos = [
    recipe.image,
    recipe.image,
    recipe.image,
    recipe.image,
    recipe.image,
    recipe.image,
    recipe.image,
    recipe.image,
    recipe.image,
    recipe.image,
    recipe.image,
    recipe.image,
  ];

  const reviews = [
    {
      name: "Food Lover",
      time: "6 days ago",
      rating: "5.0",
      text: `${recipe.name} was super amazing. The food was delicious and the experience was really good.`,
    },
    {
      name: "Recipe Explorer",
      time: "9 days ago",
      rating: "4.0",
      text: `If you're looking for delicious food, this is a great choice. Amazing flavours, great presentation and satisfying portions.`,
    },
    {
      name: "Foodie Corner",
      time: "12 days ago",
      rating: "3.0",
      text: `The food was good and the overall experience was nice.`,
    },
  ];

  return (
    <section className="bg-[#f8f8f8] py-[20px]">
      <div className="mx-auto max-w-[1200px] px-4">

        {/* ================= TABS ================= */}
        <div className="sticky top-0 z-30 bg-[#f8f8f8]">
          <div className="flex items-center gap-[30px] overflow-x-auto border-b border-[#d8d8d8]">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative whitespace-nowrap px-[12px] py-[18px] text-[16px] ${
                  activeTab === tab
                    ? "text-[#ef4f5f]"
                    : "text-[#696969]"
                }`}
              >
                {tab}

                {activeTab === tab && (
                  <span className="absolute bottom-[-1px] left-0 h-[2px] w-full bg-[#ef4f5f]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* ================================================= */}
        {/* ================= OVERVIEW ====================== */}
        {/* ================================================= */}

        {activeTab === "Overview" && (
          <div className="mt-[20px] grid grid-cols-1 gap-[20px] lg:grid-cols-[2fr_1fr]">

            {/* LEFT SIDE */}
            <div className="space-y-[16px]">

              {/* Dining Offers */}
              <div className="rounded-[8px] border border-[#e0e0e0] bg-white p-[18px]">
                <h2 className="text-[18px] font-medium text-[#1c1c1c]">
                  Dining Offers
                </h2>

                <p className="mb-[15px] text-[13px] text-[#696969]">
                  Tap on any offer to know more
                </p>

                <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-3">
                  <div className="rounded-[6px] bg-[#2f5fb3] p-[14px] text-white">
                    <p className="text-[12px] font-semibold">
                      PRE-BOOK OFFER
                    </p>

                    <h3 className="mt-[15px] text-[16px] font-semibold">
                      Flat 20% OFF
                    </h3>

                    <p className="mt-[5px] text-[11px]">
                      Valid for dine-in today
                    </p>
                  </div>

                  <div className="rounded-[6px] border border-[#e0e0e0] p-[14px]">
                    <p className="text-[12px] font-semibold text-[#3d5c92]">
                      INSTANT OFFER
                    </p>

                    <h3 className="mt-[25px] text-[15px] font-semibold">
                      Flat 10% OFF
                    </h3>

                    <p className="mt-[5px] text-[11px] text-[#696969]">
                      On bill payments
                    </p>
                  </div>

                  <div className="rounded-[6px] border border-[#e0e0e0] p-[14px]">
                    <p className="text-[12px] font-semibold text-[#3d5c92]">
                      SURPRISE
                    </p>

                    <h3 className="mt-[25px] text-[15px] font-semibold">
                      Get a scratch card
                    </h3>

                    <p className="mt-[5px] text-[11px] text-[#696969]">
                      After every transaction
                    </p>
                  </div>
                </div>
              </div>

              {/* Recipe Information */}
              <div className="rounded-[8px] border border-[#e0e0e0] bg-white p-[18px]">
                <div className="flex items-center justify-between">
                  <h2 className="text-[18px] font-medium text-[#1c1c1c]">
                    Recipe Information
                  </h2>

                  <button className="text-[13px] text-[#ef4f5f]">
                    See details{" "}
                    <FaChevronRight className="inline text-[10px]" />
                  </button>
                </div>

                <div className="mt-[18px]">
                  <p className="mb-[10px] text-[14px] text-[#696969]">
                    Cuisines
                  </p>

                  <div className="flex flex-wrap gap-[8px]">
                    {cuisines.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#e0e0e0] px-[15px] py-[7px] text-[13px] text-[#696969]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-[25px] grid grid-cols-1 gap-[15px] sm:grid-cols-2">
                  <div className="rounded-[8px] border border-[#e0e0e0] p-[14px]">
                    <p className="text-[13px] text-[#696969]">
                      Difficulty
                    </p>

                    <p className="mt-[5px] text-[16px] font-medium">
                      {recipe.difficulty}
                    </p>
                  </div>

                  <div className="rounded-[8px] border border-[#e0e0e0] p-[14px]">
                    <p className="text-[13px] text-[#696969]">
                      Preparation Time
                    </p>

                    <p className="mt-[5px] text-[16px] font-medium">
                      {recipe.prepTimeMinutes} mins
                    </p>
                  </div>
                </div>
              </div>

              {/* Average Cost */}
              <div className="rounded-[8px] border border-[#e0e0e0] bg-white p-[18px]">
                <h2 className="text-[18px] font-medium text-[#1c1c1c]">
                  Average Cost
                </h2>

                <p className="mt-[8px] text-[16px] font-medium">
                  ₹{recipe.caloriesPerServing * 2} for two people (approx.)
                </p>

                <p className="mt-[5px] text-[12px] text-[#696969]">
                  Exclusive of applicable taxes and charges.
                </p>

                <p className="mt-[18px] text-[14px] text-[#696969]">
                  Digital payments accepted
                </p>
              </div>

              {/* More Info */}
              <div className="rounded-[8px] border border-[#e0e0e0] bg-white p-[18px]">
                <h2 className="mb-[18px] text-[18px] font-medium text-[#1c1c1c]">
                  More Info
                </h2>

                <div className="grid grid-cols-1 gap-y-[13px] sm:grid-cols-2 md:grid-cols-3">
                  {moreInfo.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-[8px] text-[13px] text-[#696969]"
                    >
                      <FaCheckCircle className="text-[#267a52]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Report Error */}
              <div className="border-t border-[#e0e0e0] pt-[25px]">
                <p className="mb-[8px] text-[12px] tracking-[5px] text-[#696969]">
                  HELP US MAKE THIS BETTER
                </p>

                <h3 className="text-[18px] font-medium">
                  Report an error in this listing
                </h3>

                <p className="mt-[7px] text-[12px] text-[#696969]">
                  Help us make recipe information updated and relevant.
                </p>

                <button className="mt-[10px] text-[13px] text-[#ef4f5f]">
                  Report now{" "}
                  <FaChevronRight className="inline text-[10px]" />
                </button>
              </div>

              {/* Claim */}
              <div className="border-t border-[#e0e0e0] pt-[25px]">
                <h3 className="text-[18px] font-medium">
                  Claim this listing
                </h3>

                <p className="mt-[7px] text-[12px] text-[#696969]">
                  Claim this page to access more information.
                </p>

                <button className="mt-[10px] text-[13px] text-[#ef4f5f]">
                  Claim now{" "}
                  <FaChevronRight className="inline text-[10px]" />
                </button>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="hidden lg:block">
              <div className="sticky top-[90px] space-y-[15px]">

                {/* Reservation */}
                <div className="overflow-hidden rounded-[8px] border border-[#e0e0e0] bg-white">
                  <div className="bg-[#f4f1ff] p-[16px]">
                    <h2 className="text-[17px] font-medium">
                      Table reservation
                    </h2>

                    <p className="mt-[5px] text-[12px] text-[#3d5c92]">
                      Flat 20% OFF + more offers
                    </p>
                  </div>

                  <div className="p-[15px]">
                    <div className="grid grid-cols-2 gap-[10px]">
                      <button className="rounded-[5px] border border-[#e0e0e0] p-[10px] text-left text-[14px] text-[#696969]">
                        Today
                      </button>

                      <button className="rounded-[5px] border border-[#e0e0e0] p-[10px] text-left text-[14px] text-[#696969]">
                        1 guest
                      </button>
                    </div>

                    <button className="mt-[15px] w-full rounded-[5px] bg-[#ef4f5f] py-[12px] text-[15px] text-white">
                      Book a table
                    </button>
                  </div>
                </div>

                {/* Direction */}
                <div className="rounded-[8px] border border-[#e0e0e0] bg-white p-[16px]">
                  <h3 className="text-[17px] font-medium">
                    Direction
                  </h3>

                  <p className="mt-[8px] text-[13px] text-[#696969]">
                    Mumbai, India
                  </p>

                  <div className="mt-[15px] flex gap-[10px]">
                    <button className="flex items-center gap-[6px] rounded-[5px] border border-[#e0e0e0] px-[12px] py-[8px] text-[13px]">
                      <FaCopy />
                      Copy
                    </button>

                    <button className="flex items-center gap-[6px] rounded-[5px] border border-[#e0e0e0] px-[12px] py-[8px] text-[13px]">
                      <FaMapMarkerAlt className="text-[#ef4f5f]" />
                      Direction
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================= */}
        {/* ================ ORDER ONLINE ================== */}
        {/* ================================================= */}

        {activeTab === "Order Online" && (
          <div className="mt-[25px]">
            <div className="grid grid-cols-1 gap-[25px] lg:grid-cols-[250px_1fr]">

              {/* Sidebar */}
              <div className="rounded-[8px] border border-[#e0e0e0] bg-white p-[15px]">
                <h3 className="mb-[15px] text-[17px] font-medium">
                  Categories
                </h3>

                {[
                  "All Items",
                  "Popular",
                  "Main Course",
                  "Quick Bites",
                  "Desserts",
                  "Beverages",
                ].map((item, index) => (
                  <button
                    key={item}
                    className={`block w-full border-b border-[#eeeeee] px-[10px] py-[13px] text-left text-[14px] ${
                      index === 0
                        ? "border-l-[3px] border-l-[#ef4f5f] text-[#ef4f5f]"
                        : "text-[#696969]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* Food Items */}
              <div className="rounded-[8px] border border-[#e0e0e0] bg-white p-[20px]">
                <h2 className="mb-[20px] text-[22px] font-medium">
                  Popular Items
                </h2>

                <div className="space-y-[20px]">
                  {recipe.ingredients.slice(0, 8).map((item, index) => (
                    <div
                      key={`${item}-${index}`}
                      className="flex gap-[15px] border-b border-[#eeeeee] pb-[18px]"
                    >
                      <img
                        src={recipe.image}
                        alt={item}
                        className="h-[100px] w-[100px] rounded-[8px] object-cover"
                      />

                      <div>
                        <h3 className="text-[16px] font-medium text-[#1c1c1c]">
                          {item}
                        </h3>

                        <p className="mt-[6px] text-[13px] text-[#696969]">
                          Delicious preparation made with fresh ingredients.
                        </p>

                        <p className="mt-[8px] text-[14px] font-medium">
                          ₹{Math.round(recipe.caloriesPerServing / 2) + index * 25}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================= */}
        {/* =================== REVIEWS ===================== */}
        {/* ================================================= */}

        {activeTab === "Reviews" && (
          <div className="mx-auto mt-[25px] max-w-[850px]">
            <h2 className="mb-[25px] text-[22px] font-medium">
              {recipe.name} Reviews
            </h2>

            <div className="space-y-[20px]">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="border-b border-[#e0e0e0] pb-[25px]"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-[12px]">
                      <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#e5e5e5] text-[18px]">
                        {review.name.charAt(0)}
                      </div>

                      <div>
                        <h3 className="text-[15px] font-medium">
                          {review.name}
                        </h3>

                        <p className="text-[12px] text-[#969696]">
                          0 reviews · 0 Followers
                        </p>
                      </div>
                    </div>

                    <button className="rounded-[5px] border border-[#ef4f5f] px-[15px] py-[7px] text-[13px] text-[#ef4f5f]">
                      Follow
                    </button>
                  </div>

                  <div className="mt-[15px]">
                    <span className="rounded-[3px] bg-[#267a52] px-[7px] py-[3px] text-[11px] text-white">
                      {review.rating} ★
                    </span>

                    <span className="ml-[8px] text-[12px] text-[#969696]">
                      DINING · {review.time}
                    </span>
                  </div>

                  <p className="mt-[12px] text-[14px] leading-[24px] text-[#696969]">
                    {review.text}
                  </p>

                  {index === 1 && (
                    <div className="mt-[15px] grid grid-cols-3 gap-[8px]">
                      <img
                        src={recipe.image}
                        alt={recipe.name}
                        className="h-[150px] w-full rounded-[6px] object-cover"
                      />

                      <img
                        src={recipe.image}
                        alt={recipe.name}
                        className="h-[150px] w-full rounded-[6px] object-cover"
                      />

                      <img
                        src={recipe.image}
                        alt={recipe.name}
                        className="h-[150px] w-full rounded-[6px] object-cover"
                      />
                    </div>
                  )}

                  <div className="mt-[15px] flex gap-[30px] text-[13px] text-[#969696]">
                    <button className="flex items-center gap-[6px]">
                      <FaHeart />
                      Helpful
                    </button>

                    <button className="flex items-center gap-[6px]">
                      <FaCommentAlt />
                      Comment
                    </button>

                    <button className="flex items-center gap-[6px]">
                      <FaShare />
                      Share
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================= */}
        {/* ==================== PHOTOS ===================== */}
        {/* ================================================= */}

        {activeTab === "Photos" && (
          <div className="mt-[20px]">
            <h2 className="mb-[20px] text-[22px] font-medium">
              {recipe.name} Photos
            </h2>

            <div className="mb-[20px] flex flex-wrap gap-[10px]">
              <button className="rounded-[5px] bg-[#ef4f5f] px-[18px] py-[9px] text-[13px] text-white">
                All ({photos.length})
              </button>

              <button className="rounded-[5px] border border-[#dcdcdc] px-[18px] py-[9px] text-[13px] text-[#696969]">
                Food
              </button>

              <button className="rounded-[5px] border border-[#dcdcdc] px-[18px] py-[9px] text-[13px] text-[#696969]">
                Ambience
              </button>
            </div>

            <div className="grid grid-cols-2 gap-[10px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {photos.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${recipe.name} ${index + 1}`}
                  className="h-[180px] w-full rounded-[6px] object-cover"
                />
              ))}
            </div>
          </div>
        )}

        {/* ================================================= */}
        {/* ===================== MENU ====================== */}
        {/* ================================================= */}

        {activeTab === "Menu" && (
          <div className="mt-[20px]">
            <h2 className="mb-[20px] text-[22px] font-medium">
              {recipe.name} Menu
            </h2>

            <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2">
              <div>
                <img
                  src={recipe.image}
                  alt="Food Menu"
                  className="h-[280px] w-full rounded-[8px] object-cover"
                />

                <h3 className="mt-[10px] text-[17px] font-medium">
                  Food
                </h3>

                <p className="text-[13px] text-[#696969]">
                  {recipe.ingredients.length} items
                </p>
              </div>

              <div>
                <img
                  src={recipe.image}
                  alt="Beverages Menu"
                  className="h-[280px] w-full rounded-[8px] object-cover"
                />

                <h3 className="mt-[10px] text-[17px] font-medium">
                  Beverages
                </h3>

                <p className="text-[13px] text-[#696969]">
                  Popular drinks and refreshments
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ================================================= */}
        {/* ================= BOOK A TABLE ================= */}
        {/* ================================================= */}

        {activeTab === "Book a Table" && (
          <div className="mt-[30px] max-w-[850px]">
            <h2 className="text-[24px] font-medium">
              Select your booking details
            </h2>

            <div className="mt-[25px] grid grid-cols-1 gap-[15px] sm:grid-cols-3">
              <select className="rounded-[7px] border border-[#dcdcdc] bg-white px-[15px] py-[15px] text-[15px] outline-none">
                <option>Today</option>
                <option>Tomorrow</option>
              </select>

              <select className="rounded-[7px] border border-[#dcdcdc] bg-white px-[15px] py-[15px] text-[15px] outline-none">
                <option>1 guest</option>
                <option>2 guests</option>
                <option>3 guests</option>
                <option>4 guests</option>
              </select>

              <select className="rounded-[7px] border border-[#dcdcdc] bg-white px-[15px] py-[15px] text-[15px] outline-none">
                <option>Lunch</option>
                <option>Dinner</option>
              </select>
            </div>

            <h2 className="mt-[40px] border-b border-[#dcdcdc] pb-[12px] text-[24px] font-medium">
              Select slot
            </h2>

            <div className="mt-[25px] grid grid-cols-2 gap-[15px] sm:grid-cols-3 md:grid-cols-5">
              {[
                "2:00 PM",
                "2:15 PM",
                "2:30 PM",
                "2:45 PM",
                "3:00 PM",
                "3:15 PM",
                "3:30 PM",
                "3:45 PM",
                "4:00 PM",
                "4:15 PM",
                "4:30 PM",
                "4:45 PM",
                "5:00 PM",
                "5:15 PM",
                "5:30 PM",
                "5:45 PM",
              ].map((time) => (
                <button
                  key={time}
                  className="rounded-[18px] border border-[#dcdcdc] bg-white px-[15px] py-[17px] text-center transition hover:border-[#ef4f5f]"
                >
                  <p className="text-[15px] font-medium">{time}</p>

                  <p className="mt-[5px] text-[13px] text-[#3d5c92]">
                    2 offers
                  </p>
                </button>
              ))}
            </div>

            <button className="mt-[40px] w-full rounded-[7px] bg-[#ef4f5f] py-[16px] text-[17px] text-white">
              Proceed to cart
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default OverviewSection;