import React, { useState } from "react";
import { Link } from "react-router-dom";
import sproutSalad from "../../assets/sprout-salad.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function SproutSalad() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Sprout Salad",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Sprout Salad</h2>
      <img src={sproutSalad} alt="Sprout Salad" className="w-full max-w-md mx-auto rounded-lg mb-6" />
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1 cup mixed sprouts (moong, chana, etc.)</li>
        <li>1 tomato, 1 cucumber, 1 onion (chopped)</li>
        <li>1 green chili (optional)</li>
        <li>Salt, pepper, lemon juice</li>
        <li>Chopped coriander</li>
      </ul>
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Steam sprouts lightly if desired.</li>
        <li>Mix with chopped vegetables and seasonings.</li>
        <li>Drizzle lemon juice and garnish with coriander.</li>
        <li>Serve fresh and chilled.</li>
      </ol>
      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default SproutSalad;