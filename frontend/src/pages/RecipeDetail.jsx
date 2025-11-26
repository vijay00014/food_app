import { useParams } from "react-router-dom";

function RecipeDetail() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background p-8 font-sans text-primary">
      <h2 className="text-3xl font-bold mb-4">🍽️ Recipe Details</h2>
      <p className="text-lg text-muted mb-6">
        You're viewing details for recipe: <span className="font-semibold">{id}</span>
      </p>

      <div className="bg-accent p-6 rounded-lg shadow-soft">
        <h3 className="text-xl font-bold mb-2">Recipe Title</h3>
        <p className="mb-4 text-muted">Here you can show ingredients, steps, nutrition info, and images.</p>
        <button className="bg-primary text-white px-4 py-2 rounded-full hover:bg-primary-dark transition">
          Save to Favorites
        </button>
      </div>
    </div>
  );
}

export default RecipeDetail;