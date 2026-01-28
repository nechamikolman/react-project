import { useContext,useEffect } from "react";
import { RecipeContext } from "../context/RecipeContext";
import { useParams } from "react-router-dom";

const RecipeDetails=()=>{
    const {recipes,toggleFavorite}=useContext(RecipeContext);
    const {id}=useParams();
    const recipeid=parseInt(id);

    const recipe=recipes.find(r=>r.id==recipeid)
return(
    <div>
        <h1>{recipe.name}</h1>
        <h3>זמןהכנה:{recipe.time}</h3>
        <h3>רכיבים:</h3>
        <ul>
        {recipe.ingredients.map((ingredient,i)=>(       
           <li key={i}>{ingredient}</li>
        ))}
        </ul>
        <h3>קטגוריה:{recipe.category}</h3>
         <button onClick={() => toggleFavorite(recipe.id)}>
            אהבתי:{recipe.favorite ? "❤️" : "🤍"}
          </button>
       



    </div>
)
}
export default RecipeDetails;