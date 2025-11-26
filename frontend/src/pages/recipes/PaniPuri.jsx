import React, { useState } from "react";
import { Link } from "react-router-dom";
import paniPuri from "../../assets/Pani-Puri.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function PaniPuri() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Pani Puri",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Pani Puri</h2>
      <img src={paniPuri} alt="Pani Puri" className="w-full max-w-md mx-auto rounded-lg mb-6" />
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>Ready-made puris</li>
        <li>Boiled potatoes and chickpeas</li>
        <li>Tamarind pulp, mint leaves, green chili</li>
        <li>Black salt, cumin powder, chaat masala</li>
        <li>Cold water</li>
      </ul>
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Blend mint, chili, tamarind, spices, and water to make pani.</li>
        <li>Mix potatoes and chickpeas for filling.</li>
        <li>Crack puris, fill with stuffing, dip in pani, and serve immediately.</li>
      </ol>
      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default PaniPuri;