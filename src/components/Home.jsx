import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";
import homeImage from "../תמונה דף הבית.png";
const Home=()=>{
    const {recipes}=useContext(RecipeContext)
return(
    <div>
      <h1>ברוכים הבאים לאתר המתכונים</h1>
      <img src={homeImage} alt="home" />
    </div>
)
}
export default Home;