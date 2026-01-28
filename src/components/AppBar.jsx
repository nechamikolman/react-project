import React from "react";
import { Link } from "react-router-dom";

function AppBar() {
  return (
    <nav>
      <ul style={{ display: "flex", listStyle: "none", gap: "20px" }}>
        <li><Link to="/">בית</Link></li>
        <li><Link to="/RecipeList">מתכונים</Link></li>
        <li><Link to="/Login">התחברות</Link></li>
      </ul>
    </nav>
  );
}

export default AppBar;
