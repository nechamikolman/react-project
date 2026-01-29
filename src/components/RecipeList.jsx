import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";
import { useNavigate } from "react-router-dom";

const RecipeList = () => {

  const { recipes } = useContext(RecipeContext);
  const navigate = useNavigate();

  return (
    <div>
      {recipes.map((recipe) => (
        <button onClick={() => navigate(`/RecipeList/${recipe.id}`)}>
        <div key={recipe.id} >
          <h3>{recipe.name}</h3>
          <p>זמן הכנה: {recipe.time}</p>
          <p>קטגוריה: {recipe.category}</p>
        </div>
        </button>
      ))}
      <button onClick={() => navigate("/AddRecipe")} >להוספת מתכון</button>
    </div>
  );
};

export default RecipeList;