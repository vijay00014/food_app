import React, { useState } from "react";
import { Link } from "react-router-dom";
import vadaPav from "../../assets/vada-pav.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function VadaPav() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Vada Pav",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Vada Pav</h2>
      <img src={vadaPav} alt="Vada Pav" className="w-full max-w-md mx-auto rounded-lg mb-6" />
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>4 pav buns</li>
        <li>2 boiled potatoes</li>
        <li>1 tsp mustard seeds, curry leaves</li>
        <li>1 tsp ginger-garlic paste</li>
        <li>1/2 tsp turmeric, salt</li>
        <li>1 cup besan (gram flour)</li>
        <li>Red chili powder, water, oil for frying</li>
        <li>Dry garlic chutney, green chutney</li>
      </ul>
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Sauté mustard seeds, curry leaves, ginger-garlic paste, turmeric. Add mashed potatoes and salt.</li>
        <li>Shape into balls. Make besan batter with chili powder, salt, and water.</li>
        <li>Dip balls in batter and deep fry until golden.</li>
        <li>Slice pav, spread chutneys, place vada inside. Serve hot.</li>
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

export default VadaPav;