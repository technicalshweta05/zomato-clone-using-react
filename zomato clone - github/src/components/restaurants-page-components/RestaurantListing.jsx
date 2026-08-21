// src/components/restaurants-page-components/RestaurantListing.jsx

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiStar } from "react-icons/fi";

export default function RestaurantListing() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes?limit=20")
      .then((response) => response.json())
      .then((data) => {
        setRestaurants(data.recipes);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching restaurants:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="py-[40px]">
        <div className="container mx-auto max-w-[1200px] px-4">
          <h2 className="text-[26px] font-medium text-[#1c1c1c]">
            Restaurants in Mumbai
          </h2>

          <p className="mt-[30px] text-[16px] text-[#696969]">
            Loading restaurants...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-[40px]">
      <div className="container mx-auto max-w-[1200px] px-4">
        <h2 className="text-[26px] font-medium leading-snug text-[#1c1c1c]">
          Restaurants in Mumbai
        </h2>

        <div className="mt-[28px] grid grid-cols-1 gap-x-[28px] gap-y-[42px] sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => {
            // DummyJSON recipes API does not provide pricePerServing
            // Creating a display price from available recipe data
            const price = Math.round(
              (restaurant.caloriesPerServing || 100) * 0.8
            );

            return (
              <Link
                to={`/recipe/${restaurant.id}`}
                key={restaurant.id}
                className="group block"
              >
                {/* Restaurant Image */}
                <div className="relative h-[240px] w-full overflow-hidden rounded-[10px]">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  {/* Promoted */}
                  <span className="absolute left-[8px] top-[8px] rounded-[2px] bg-black/30 px-[6px] py-[2px] text-[9px] text-white">
                    Promoted
                  </span>

                  {/* Offer */}
                  <div className="absolute bottom-0 left-0 bg-[#256fbd] px-[12px] py-[5px]">
                    <span className="text-[13px] font-medium text-white">
                      Flat 10% OFF
                    </span>
                  </div>
                </div>

                {/* Restaurant Name + Rating */}
                <div className="mt-[10px] flex items-center justify-between gap-[10px]">
                  <h3 className="truncate text-[16px] font-medium text-[#1c1c1c]">
                    {restaurant.name}
                  </h3>

                  <div className="flex shrink-0 items-center gap-[3px] rounded-[4px] bg-[#267e3e] px-[6px] py-[2px] text-[11px] text-white">
                    {restaurant.rating}
                    <FiStar className="text-[10px]" />
                  </div>
                </div>

                {/* Cuisine + Price */}
                <div className="mt-[5px] flex items-center justify-between gap-[10px]">
                  <p className="truncate text-[13px] text-[#828282]">
                    {Array.isArray(restaurant.cuisine)
                      ? restaurant.cuisine.join(", ")
                      : restaurant.cuisine}
                  </p>

                  <p className="shrink-0 text-[13px] text-[#828282]">
                    ₹{price} for one
                  </p>
                </div>

                {/* Location */}
                <p className="mt-[5px] truncate text-[13px] text-[#828282]">
                  Mumbai
                </p>

                {/* Delivery / Open Time */}
                <div className="mt-[5px] flex items-center justify-between">
                  <p className="text-[13px] text-[#e35b5b]">
                    Opens at {restaurant.cookTimeMinutes} min
                  </p>

                  <p className="text-[11px] text-[#696969]">
                    {restaurant.prepTimeMinutes} min
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}