import { useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import Search from "./pages/Search.jsx";
import RecipeDetails from "./pages/RecipeDetails.jsx";
import About from "./pages/About.jsx";

export default function App() {
  // Search state lives here so results are still there after visiting a recipe
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);

  return (
    <>
      <nav className="navbar">
        <span className="brand">🍲 Recipe Finder</span>
        <div className="links">
          <NavLink to="/" end>Search</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>
      </nav>
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Search
                query={query}
                setQuery={setQuery}
                recipes={recipes}
                setRecipes={setRecipes}
              />
            }
          />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
