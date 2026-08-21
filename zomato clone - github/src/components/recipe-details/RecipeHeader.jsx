

import {
  FiNavigation,
  FiShare2,
  FiMessageSquare,
  FiCalendar,
  FiPhone,
  FiInfo,
} from "react-icons/fi";

const RecipeHeader = ({ recipe }) => {
  if (!recipe) return null;

  const rating = Number(recipe.rating || 0).toFixed(1);
  const deliveryRating = Math.max(Number(recipe.rating || 0) - 0.8, 1).toFixed(1);

  const cuisineText = Array.isArray(recipe.cuisine)
    ? recipe.cuisine.join(", ")
    : recipe.cuisine || "Restaurant";

  const ingredients = recipe.ingredients || [];
  const images = [
    recipe.image,
    recipe.image,
    recipe.image,
    recipe.image,
  ];

  return (
    <section className="pt-[24px] pb-[16px]">
      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-[10px] text-[14px] text-[#828282] mb-[28px]">
          <span>Home</span>
          <span>/</span>
          <span>India</span>
          <span>/</span>
          <span>Mumbai</span>
          <span>/</span>
          <span>Restaurants</span>
          <span>/</span>
          <span className="text-[#9c9c9c]">{recipe.name}</span>
        </div>

        {/* Restaurant Info */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-[24px] mb-[18px]">
          <div>
            <h1 className="text-[42px] font-medium leading-[50px] text-[#1c1c1c]">
              {recipe.name}
            </h1>

            <p className="text-[20px] leading-[28px] text-[#696969] mt-[4px]">
              {cuisineText}
            </p>

            <p className="text-[18px] leading-[26px] text-[#828282] mt-[2px]">
              Mumbai, India
            </p>

            <div className="flex flex-wrap items-center gap-[10px] mt-[10px] text-[17px] text-[#696969]">
              <span className="text-[#e35b5b]">Open now</span>

              <span>−</span>

              <span>
                {recipe.cookTimeMinutes || 30} min delivery
              </span>

              <FiInfo className="text-[17px]" />

              <span className="text-[#bdbdbd]">|</span>

              <span>
                ₹{Math.round(Number(recipe.pricePerServing || 0) * 83)} for two
              </span>

              <span className="text-[#bdbdbd]">|</span>

              <FiPhone className="text-[#e35b5b]" />

              <span className="underline">
                +91 87955214
              </span>

              <span className="text-[#e35b5b]">+1 more</span>
            </div>
          </div>

          {/* Ratings */}
          <div className="flex items-start gap-[48px] lg:pt-[10px]">
            <div className="flex items-center gap-[10px]">
              <span className="bg-[#267e3e] text-white px-[9px] py-[5px] rounded-[6px] text-[17px] font-semibold">
                {rating}★
              </span>

              <div>
                <p className="text-[18px] font-medium text-[#363636]">
                  {Math.round(Number(recipe.rating || 0) * 180)}
                </p>

                <p className="text-[16px] text-[#696969] whitespace-nowrap">
                  Dining Ratings
                </p>
              </div>
            </div>

            <div className="flex items-center gap-[10px]">
              <span className="bg-[#267e3e] text-white px-[9px] py-[5px] rounded-[6px] text-[17px] font-semibold">
                {deliveryRating}★
              </span>

              <div>
                <p className="text-[18px] font-medium text-[#363636]">
                  {Math.round(Number(recipe.rating || 0) * 40)}
                </p>

                <p className="text-[16px] text-[#696969] whitespace-nowrap">
                  Delivery Ratings
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-[12px] mb-[18px]">
          <button className="flex items-center gap-[7px] border border-[#cfcfcf] rounded-[10px] px-[16px] py-[10px] text-[17px] text-[#363636] hover:bg-[#f8f8f8] transition">
            <FiNavigation className="text-[#ef4f5f] text-[20px]" />
            Direction
          </button>

          <button className="flex items-center gap-[7px] border border-[#cfcfcf] rounded-[10px] px-[16px] py-[10px] text-[17px] text-[#363636] hover:bg-[#f8f8f8] transition">
            <FiShare2 className="text-[#ef4f5f] text-[20px]" />
            Share
          </button>

          <button className="flex items-center gap-[7px] border border-[#cfcfcf] rounded-[10px] px-[16px] py-[10px] text-[17px] text-[#363636] hover:bg-[#f8f8f8] transition">
            <FiMessageSquare className="text-[#ef4f5f] text-[20px]" />
            Reviews
          </button>

          <button className="flex items-center gap-[7px] border border-[#cfcfcf] rounded-[10px] px-[16px] py-[10px] text-[17px] text-[#363636] hover:bg-[#f8f8f8] transition">
            <FiCalendar className="text-[#ef4f5f] text-[20px]" />
            Book a table
          </button>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-[8px] h-[400px] md:h-[400px] overflow-hidden">
          {/* Main Image */}
          <div className="overflow-hidden h-[400px]">
            <img
              src={images[0]}
              alt={recipe.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Middle Images */}
          <div className="grid grid-rows-2 gap-[8px] h-[400px]">
            <div className="overflow-hidden">
              <img
                src={images[1]}
                alt={recipe.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="overflow-hidden">
              <img
                src={images[2]}
                alt={recipe.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Gallery Image */}
          <div className="relative overflow-hidden h-[400px]">
            <img
              src={images[3]}
              alt={recipe.name}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <button className="text-white text-[20px] font-medium">
                View Gallery
              </button>
            </div>
          </div>
        </div>

        {/* Small Recipe Info */}
        <div className="flex flex-wrap gap-[20px] mt-[18px] text-[15px] text-[#696969]">
          <span>
            <strong className="text-[#363636]">Cuisine:</strong> {cuisineText}
          </span>

          <span>
            <strong className="text-[#363636]">Prep:</strong>{" "}
            {recipe.prepTimeMinutes || 10} min
          </span>

          <span>
            <strong className="text-[#363636]">Cook:</strong>{" "}
            {recipe.cookTimeMinutes || 30} min
          </span>

          <span>
            <strong className="text-[#363636]">Serves:</strong>{" "}
            {recipe.servings || 2}
          </span>
        </div>
      </div>
    </section>
  );
};

export default RecipeHeader;