import { useState } from "react";
import RecipeCard from "../components/RecipeCard.jsx";
import { API_BASE, SPOONACULAR_API_KEY } from "../config.js";

export default function Search({ query, setQuery, recipes, setRecipes }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(recipes.length > 0);

  // fetch + useState, triggered by a user event (form submit)
  async function handleSubmit(event) {
    event.preventDefault();
    const text = query.trim();
    if (!text) return;

    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({
        apiKey: SPOONACULAR_API_KEY,
        query: text,
        number: "12"
      });
      const response = await fetch(`${API_BASE}/recipes/complexSearch?${params}`);
      if (!response.ok) {
        throw new Error(
          response.status === 402
            ? "Daily API limit reached. Try again tomorrow."
            : `Request failed (status ${response.status})`
        );
      }
      const data = await response.json();
      setRecipes(data.results);
      setSearched(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h1>Find a recipe</h1>
      <form className="search" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search recipes, e.g. pasta"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search recipes"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
      {searched && !loading && !error && recipes.length === 0 && (
        <p>No recipes found. Try another search.</p>
      )}

      <div className="grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </section>
  );
}
