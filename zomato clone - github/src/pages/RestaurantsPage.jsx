import Collections from "../components/restaurants-page-components/Collections";
import FeaturedBanner from "../components/restaurants-page-components/FeaturedBanner";
import RestaurantListing from "../components/restaurants-page-components/RestaurantListing";
import ExploreOptions from "../components/restaurants-page-components/ExploreOptions";

export default function RestaurantsPage() {
  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Collections />
      <FeaturedBanner />
      <RestaurantListing />
      <ExploreOptions />
    </div>
  );
}