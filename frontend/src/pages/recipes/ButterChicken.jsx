import React, { useState } from "react";
import { Link } from "react-router-dom";
import butterChicken from "../../assets/butter-chicken.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function ButterChicken() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Butter Chicken",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Butter Chicken</h2>
      <img src={butterChicken} alt="Butter Chicken" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1 kg chicken (boneless or bone-in)</li>
        <li>1 cup hung curd</li>
        <li>1 tbsp ginger-garlic paste</li>
        <li>1 tsp red chili powder</li>
        <li>1 tsp turmeric</li>
        <li>1 tsp garam masala</li>
        <li>1 tbsp lemon juice</li>
        <li>6 tomatoes, 2 onions, 6 garlic cloves, 1-inch ginger</li>
        <li>Whole spices: bay leaf, cinnamon, cardamom, cloves</li>
        <li>1/2 cup cream, 2 tbsp butter</li>
        <li>Salt, kasoori methi, coriander leaves</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Marinate chicken with curd, spices, lemon juice. Rest 1 hour.</li>
        <li>Grill or pan-fry chicken until golden.</li>
        <li>Boil tomatoes, onions, ginger, garlic, and whole spices. Blend and strain.</li>
        <li>Cook gravy with butter, add grilled chicken, cream, kasoori methi.</li>
        <li>Simmer until thick. Garnish with coriander and serve hot.</li>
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

export default ButterChicken;