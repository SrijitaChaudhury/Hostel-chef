import { useState } from "react";
import Home from "./Home";
import RecipeStory from "./RecipeStory";
import { recipes } from "./data/recipes";

export default function App() {
  const [openId, setOpenId] = useState(null);
  const recipe = recipes.find((r) => r.id === openId);

  if (!recipe) return <Home onOpen={setOpenId} />;
  return <RecipeStory key={openId} recipe={recipe} onBack={() => setOpenId(null)} />;
}