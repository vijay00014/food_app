import React, { useState } from "react";
import { Link } from "react-router-dom";
import samosa from "../../assets/samosa.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Samosa() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Samosa",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Samosa</h2>
      <img src={samosa} alt="Samosa" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>2 cups all-purpose flour</li>
        <li>3 tbsp oil</li>
        <li>1/2 tsp salt</li>
        <li>Water (for dough)</li>
        <li>2 cups boiled potatoes</li>
        <li>1/2 cup peas</li>
        <li>1 tsp cumin seeds</li>
        <li>1 tsp garam masala</li>
        <li>1 tsp chili powder</li>
        <li>Salt to taste</li>
        <li>Oil for frying</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Make dough with flour, oil, salt, and water. Rest for 30 mins.</li>
        <li>Sauté cumin, peas, and mashed potatoes with spices.</li>
        <li>Roll dough into discs, fill with mixture, shape into cones.</li>
        <li>Seal edges and deep fry until golden brown.</li>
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

export default Samosa;