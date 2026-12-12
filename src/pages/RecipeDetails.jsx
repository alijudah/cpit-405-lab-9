import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_BASE, SPOONACULAR_API_KEY } from "../config.js";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // fetch + useEffect, runs when the component loads (and when the id changes)
  useEffect(() => {
    const controller = new AbortController();

    async function loadRecipe() {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams({ apiKey: SPOONACULAR_API_KEY });
        const response = await fetch(
          `${API_BASE}/recipes/${id}/information?${params}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error(`Request failed (status ${response.status})`);
        }
        setRecipe(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadRecipe();
    return () => controller.abort();
  }, [id]);

  if (loading) return <p>Loading recipe...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!recipe) return null;

  const steps = recipe.analyzedInstructions?.[0]?.steps ?? [];

  return (
    <article className="details">
      <Link to="/" className="back">← Back to results</Link>
      <h1>{recipe.title}</h1>
      <img src={recipe.image} alt={recipe.title} />

      <p className="meta">
        ⏱ {recipe.readyInMinutes} min · 🍽 {recipe.servings} servings
      </p>

      <h2>Ingredients</h2>
      <ul>
        {recipe.extendedIngredients.map((item, index) => (
          <li key={`${item.id}-${index}`}>{item.original}</li>
        ))}
      </ul>

      <h2>Instructions</h2>
      {steps.length > 0 ? (
        <ol>
          {steps.map((step) => (
            <li key={step.number}>{step.step}</li>
          ))}
        </ol>
      ) : (
        <p>No instructions available for this recipe.</p>
      )}

      {recipe.sourceUrl && (
        <p>
          <a href={recipe.sourceUrl} target="_blank" rel="noreferrer">
            View original recipe
          </a>
        </p>
      )}
    </article>
  );
}
