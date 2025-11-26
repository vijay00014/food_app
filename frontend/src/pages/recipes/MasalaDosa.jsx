import React, { useState } from "react";
import { Link } from "react-router-dom";
import masalaDosa from "../../assets/masala-dosa.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function MasalaDosa() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Masala Dosa",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Masala Dosa</h2>
      <img src={masalaDosa} alt="Masala Dosa" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1 cup rice</li>
        <li>1/4 cup urad dal</li>
        <li>1/4 tsp fenugreek seeds</li>
        <li>Salt, water (for batter)</li>
        <li>2 boiled potatoes</li>
        <li>1 onion, sliced</li>
        <li>1 tsp mustard seeds</li>
        <li>Curry leaves, green chili, turmeric</li>
        <li>Oil for cooking</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Soak rice, urad dal, and fenugreek for 6 hours. Grind and ferment overnight.</li>
        <li>Prepare filling: sauté mustard seeds, curry leaves, onion, chili, turmeric. Add mashed potatoes and salt.</li>
        <li>Heat tawa, pour batter, spread thin. Drizzle oil and cook until crisp.</li>
        <li>Place filling in center, fold dosa, and serve with chutney and sambar.</li>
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

export default MasalaDosa;