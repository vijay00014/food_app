import React, { useState } from "react";
import { Link } from "react-router-dom";
import chaat from "../../assets/chaat.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Chaat() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Chaat",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Chaat</h2>
      <img src={chaat} alt="Chaat" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>Boiled potatoes and chickpeas</li>
        <li>Chopped onions and tomatoes</li>
        <li>Tamarind chutney and mint chutney</li>
        <li>Yogurt, chaat masala, sev</li>
        <li>Salt, coriander leaves</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Layer potatoes and chickpeas in a bowl.</li>
        <li>Add chopped onions, tomatoes, and chutneys.</li>
        <li>Top with yogurt, sprinkle chaat masala and sev.</li>
        <li>Garnish with coriander and serve immediately.</li>
      </ol>

      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default Chaat;