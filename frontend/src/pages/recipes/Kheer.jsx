import React, { useState } from "react";
import { Link } from "react-router-dom";
import kheer from "../../assets/kheer.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Kheer() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Kheer",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Kheer</h2>
      <img src={kheer} alt="Kheer" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1/4 cup basmati rice</li>
        <li>1 liter full-fat milk</li>
        <li>1/2 cup sugar</li>
        <li>2 tbsp chopped nuts (cashews, almonds)</li>
        <li>1/4 tsp cardamom powder</li>
        <li>Raisins and saffron strands (optional)</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Wash and soak rice for 30 minutes.</li>
        <li>Boil milk in a heavy pan. Add soaked rice and cook on low flame.</li>
        <li>Stir continuously until rice is soft and milk thickens.</li>
        <li>Add sugar, cardamom, nuts, and raisins. Simmer for 5 more minutes.</li>
        <li>Garnish with saffron and serve warm or chilled.</li>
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

export default Kheer;