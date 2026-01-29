import { useContext, useState } from "react";
import { RecipeContext } from "../context/RecipeContext";
import { useNavigate } from "react-router-dom";


const AddRecipe=()=>{
    const { setRecipes } = useContext(RecipeContext); 
    const navigate = useNavigate();

    const [id,setId]=useState();
    const [name,setName]=useState("");
    const [time,setTime]=useState();
    const [ingredients,setIngredients]=useState("");
    const [category,setCategory]=useState("");

    const handleSubmit = () => {
        const newRecipe = {
            id: parseInt(id),
            name,
            time,
            ingredients: ingredients.split(","),
            category,
            favorite: false
        };
        setRecipes((prev) => [...prev, newRecipe]);
        alert("המתכון נוסף בהצלחה!");
        navigate("/RecipeList"); 
    };

   return(
    <div>
      <input type="number" placeholder="id" onChange={(e) => setId(e.target.value)} />
      <input type="text" placeholder="שם" onChange={(e) => setName(e.target.value)} />
      <input type="number" placeholder="זמן הככנה" onChange={(e) => setTime(e.target.value)} />
      <input type="text" placeholder="רשימת מרכיבים" onChange={(e) => setIngredients(e.target.value)} />
      <input type="text" placeholder="קטגוריה" onChange={(e) => setCategory(e.target.value)} />

      <button onClick={handleSubmit}>שמור מתכון</button>
    </div>
   )
}
export default AddRecipe;