

import { Routes, Route } from "react-router-dom";

import RootLayout from "./components/common/RootLayout";
import RestaurantsPage from "./pages/RestaurantsPage";
import RecipeDetailsPage from "./pages/RecipeDetailsPage";
import Error404 from "./pages/Error404";

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<RestaurantsPage />} />
        <Route path="/restaurants" element={<RestaurantsPage />} />
        <Route path="/recipe/:id" element={<RecipeDetailsPage />} />
        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}

export default App;