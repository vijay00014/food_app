import React, { useState } from "react";
import { Link } from "react-router-dom";
import mulligatawny from "../../assets/mulligatawny.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Mulligatawny() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Mulligatawny",
        feedback,
        timestamp: new Date(),
      });
      setFeedback("");
      alert("Thanks for sharing your recipe!");
    } catch (error) {
      console.error("Error submitting recipe:", error);
    }
  }

  return (
    <div className="min-h-screen bg-background px-6 py-12 text-muted font-sans">
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Mulligatawny Soup</h2>
      <img src={mulligatawny} alt="Mulligatawny" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1/2 cup red lentils</li>
        <li>1 onion, 1 carrot, 1 apple (chopped)</li>
        <li>1 tsp curry powder</li>
        <li>1/2 tsp turmeric</li>
        <li>3 cups vegetable broth</li>
        <li>Salt, pepper, lemon juice</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Sauté onion, carrot, and apple in oil until soft and fragrant.</li>
        <li>Add curry powder and turmeric, stir for 1 minute.</li>
        <li>Add lentils and vegetable broth. Bring to a boil.</li>
        <li>Simmer for 20–25 minutes until lentils are tender.</li>
        <li>Blend the soup until smooth, season with salt, pepper, and lemon juice.</li>
        <li>Serve hot, garnished with fresh coriander or a swirl of cream.</li>
      </ol>

      <div className="bg-white p-6 rounded-xl shadow-soft">
        <h3 className="text-xl font-semibold text-primary-dark mb-2 text-center">💬 Share Your Version</h3>
        <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto">
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Write your experience or recipe variation here..."
            className="w-full p-4 border border-muted rounded-lg resize-none"
            rows="5"
          ></textarea>
          <button
            type="submit"
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition"
          >
            Submit Your Recipe
          </button>
        </form>
      </div>

      <div className="mt-16 text-center space-x-4">
        <Link to="/recipes/indian">
          <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition">
            🔙 Back to Indian Cuisine
          </button>
        </Link>
        <Link to="/recipes">
          <button className="bg-secondary text-white px-6 py-2 rounded-lg hover:bg-secondary-dark transition">
            📖 Explore All Recipes
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Mulligatawny;