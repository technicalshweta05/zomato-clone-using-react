import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import RecipeHeader from "../components/recipe-details/RecipeHeader";
import OverviewSection from "../components/recipe-details/OverviewSection";

const RecipeDetailsPage = () => {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://dummyjson.com/recipes/${id}`
        );

        const data = await response.json();

        setRecipe(data);
      } catch (error) {
        console.error("Error fetching recipe:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto max-w-[1200px] px-4 py-[80px]">
        <p className="text-[20px] text-[#696969]">
          Loading recipe details...
        </p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container mx-auto max-w-[1200px] px-4 py-[80px]">
        <p className="text-[20px] text-[#696969]">
          Recipe not found.
        </p>
      </div>
    );
  }

  return (
    <>
      <RecipeHeader recipe={recipe} />

      <OverviewSection recipe={recipe} />
    </>
  );
};

export default RecipeDetailsPage;