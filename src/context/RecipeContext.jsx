import { createContext, useState } from "react";

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([
  { id: 1, name: "Pasta", time: "30 דקות", ingredients: ["פסטה", "רוטב", "גבינה"], category: "חלבי", favorite: false },
  { id: 2, name: "Salad", time: "10 דקות", ingredients: ["חסה", "עגבניה", "מלפפון"], category: "פרווה", favorite: false },
  { id: 3, name: "שקשוקה", time: "20 דקות", ingredients: ["ביצים", "עגבניות", "פלפל", "בצל", "שום", "תבלינים"], category: "חלבי", favorite: false },
  { id: 4, name: "חומוס ביתי", time: "15 דקות", ingredients: ["חומוס מבושל", "שום", "טחינה", "לימון", "מלח", "שמן זית"], category: "פרווה", favorite: false },
  { id: 5, name: "מרק עדשים כתומות", time: "40 דקות", ingredients: ["עדשים כתומות", "בצל", "גזר", "סלרי", "תבלינים"], category: "פרווה", favorite: false },
  { id: 6, name: "עוגת שוקולד", time: "50 דקות", ingredients: ["קמח", "סוכר", "ביצים", "שוקולד", "חמאה"], category: "חלבי", favorite: false },
  { id: 7, name: "סושי ירקות", time: "60 דקות", ingredients: ["אורז לסושי", "אצות נורי", "אבוקדו", "מלפפון", "גזר"], category: "פרווה", favorite: false },
  { id: 8, name: "פיצה ביתית", time: "90 דקות", ingredients: ["קמח", "שמרים", "מים", "רוטב עגבניות", "גבינה", "תוספות"], category: "חלבי", favorite: false },
  { id: 9, name: "בורקס תפוחי אדמה", time: "45 דקות", ingredients: ["פילו", "תפוחי אדמה", "בצל", "שמן", "תבלינים"], category: "חלבי", favorite: false },
  { id: 10, name: "קוסקוס עם ירקות", time: "30 דקות", ingredients: ["קוסקוס", "גזר", "קישוא", "פטריות", "תבלינים"], category: "פרווה", favorite: false },
  { id: 11, name: "חביתה ירקות", time: "15 דקות", ingredients: ["ביצים", "פלפל", "בצל", "קישוא", "תבלינים"], category: "חלבי", favorite: false },
  { id: 12, name: "פלאפל", time: "60 דקות", ingredients: ["חומוס", "בצל", "שום", "פטרוזיליה", "תבלינים", "שמן לטיגון"], category: "פרווה", favorite: false },
  { id: 13, name: "מרק ירקות", time: "35 דקות", ingredients: ["גזר", "קישוא", "תפוחי אדמה", "סלרי", "בצל", "תבלינים"], category: "פרווה", favorite: false },
  { id: 14, name: "עוגיות שוקולד צ׳יפס", time: "25 דקות", ingredients: ["קמח", "סוכר", "ביצים", "חמאה", "שוקולד צ׳יפס"], category: "חלבי", favorite: false },
  { id: 15, name: "סלט טבולה", time: "15 דקות", ingredients: ["פטרוזיליה", "עגבניות", "בצל", "בורגול", "לימון", "שמן זית"], category: "פרווה", favorite: false },
  { id: 16, name: "פשטידת ירקות", time: "50 דקות", ingredients: ["בצל", "גזר", "קישוא", "ביצים", "קמח", "גבינה"], category: "חלבי", favorite: false },
  { id: 17, name: "לחם ביתי", time: "120 דקות", ingredients: ["קמח", "שמרים", "מים", "מלח", "שמן זית"], category: "פרווה", favorite: false },
  { id: 18, name: "חביתת תרד", time: "20 דקות", ingredients: ["ביצים", "תרד", "בצל", "שום", "תבלינים"], category: "חלבי", favorite: false },
  { id: 19, name: "שניצל טבעוני", time: "40 דקות", ingredients: ["חומוס טחון", "קמח", "פירורי לחם", "תבלינים"], category: "פרווה", favorite: false },
  { id: 20, name: "עוגת גזר", time: "60 דקות", ingredients: ["קמח", "גזר מגורד", "ביצים", "סוכר", "שמן", "אגוזים"], category: "חלבי", favorite: false }
  ]);
  
  const [user, setUser] = useState(["",""]);
  const toggleFavorite = (id) => {
    setRecipes((prevRecipes) =>
      prevRecipes.map((recipe) =>
        recipe.id === id
          ? { ...recipe, favorite: !recipe.favorite }
          : recipe
      )
    );
  };
  return (
    <RecipeContext.Provider value={{ recipes, setRecipes, user, setUser ,toggleFavorite}}>
      {children}
    </RecipeContext.Provider>
  );
};

