import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AppBar from "./components/AppBar"
import Home from "./components/Home";
import RecipeList from "./components/RecipeList";
import RecipeDetails from "./components/RecipeDetails";
import Login from "./components/Login";
import AddRecipe from "./components/AddRecipe";

function App() {
  return (
    <Router>
      <AppBar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/RecipeList" element={<RecipeList />} />
        <Route path="/RecipeList/:id" element={<RecipeDetails />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/AddRecipe" element={<AddRecipe />} />
      </Routes>
    </Router>
  );
}

export default App;

