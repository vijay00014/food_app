import React, { useState } from "react";
import { Link } from "react-router-dom";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";
import biryani from "../../assets/biryani.png";

function Biryani() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Biryani",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Biryani</h2>
      <img src={biryani} alt="Biryani" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>2 cups basmati rice</li>
        <li>500g chicken or mixed vegetables</li>
        <li>1 cup yogurt</li>
        <li>2 onions, sliced</li>
        <li>1 tbsp ginger-garlic paste</li>
        <li>Whole spices (bay leaf, cloves, cinnamon)</li>
        <li>1 tsp biryani masala</li>
        <li>Saffron soaked in warm milk</li>
        <li>Salt to taste</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Marinate chicken/veggies in yogurt, spices, and paste for 1 hour.</li>
        <li>Cook rice with whole spices until 80% done.</li>
        <li>Layer rice and meat/veggies in a pot, drizzle saffron milk.</li>
        <li>Cover and cook on low heat for 20–30 minutes.</li>
      </ol>

      {/* Feedback form and navigation same as PaneerTikka.jsx */}
    </div>
  );
}

export default Biryani;