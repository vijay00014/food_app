import React, { useState } from "react";
import { Link } from "react-router-dom";
import pakora from "../../assets/pakora.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Pakora() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Pakora",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Pakora</h2>
      <img src={pakora} alt="Pakora" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1 cup gram flour (besan)</li>
        <li>1/2 tsp turmeric, chili powder, ajwain</li>
        <li>Salt to taste</li>
        <li>Water to make batter</li>
        <li>Vegetables: onion, potato, spinach, etc.</li>
        <li>Oil for deep frying</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Mix besan with spices and water to form thick batter.</li>
        <li>Add sliced vegetables and coat well.</li>
        <li>Heat oil and drop spoonfuls of mixture.</li>
        <li>Fry until golden and crisp. Serve with chutney.</li>
      </ol>

      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default Pakora;