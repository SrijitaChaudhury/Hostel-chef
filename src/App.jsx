import RecipeStory from "./RecipeStory";
import { recipes } from "./data/recipes";

export default function App() {
  return <RecipeStory recipe={recipes[0]} />;
}