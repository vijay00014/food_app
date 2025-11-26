import React, { useState } from "react";
import { Link } from "react-router-dom";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";
import paneerTikka from "../../assets/paneer-tikka.png";

function PaneerTikka() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Paneer Tikka",
        feedback,
        timestamp: new Date(),
      });
      setFeedback("");
      alert("Thanks for sharing your recipe!");
    } catch (error) {
      console.error("Error submitting recipe:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background px-6 py-12 text-muted font-sans">
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Paneer Tikka</h2>
      <img src={paneerTikka} alt="Paneer Tikka" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>250g paneer cubes</li>
        <li>1/2 cup yogurt</li>
        <li>1 tbsp ginger-garlic paste</li>
        <li>1 tsp red chili powder</li>
        <li>1/2 tsp turmeric</li>
        <li>1 tsp garam masala</li>
        <li>Salt to taste</li>
        <li>1 tbsp lemon juice</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Mix all ingredients (except paneer) into a marinade.</li>
        <li>Add paneer cubes and coat well. Marinate for 1 hour.</li>
        <li>Skewer and grill or bake at 200°C for 15–20 minutes.</li>
        <li>Serve hot with mint chutney and lemon wedges.</li>
      </ol>

      {/* 💬 Share Your Version */}
      <div className="bg-white p-6 rounded-xl shadow-soft">
        <h3 className="text-xl font-semibold text-primary-dark mb-2 text-center">💬 Share Your Version</h3>
        <p className="text-muted text-center mb-4">
          Did you try making Paneer Tikka using BiteBook? We'd love to hear how it turned out!
        </p>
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

      {/* 🧭 Navigation Buttons */}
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

export default PaneerTikka;