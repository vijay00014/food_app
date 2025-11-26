import React, { useState } from "react";
import { Link } from "react-router-dom";
import masalaChai from "../../assets/Chai.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function MasalaChai() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Masala Chai",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Masala Chai</h2>
      <img src={masalaChai} alt="Masala Chai" className="w-full max-w-md mx-auto rounded-lg mb-6" />
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1 cup water</li>
        <li>1 cup milk</li>
        <li>2 tsp tea leaves</li>
        <li>1 inch ginger, crushed</li>
        <li>2 cardamom pods</li>
        <li>Sugar to taste</li>
      </ul>
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Boil water with ginger and cardamom.</li>
        <li>Add tea leaves and simmer for 2 minutes.</li>
        <li>Add milk and sugar, boil again.</li>
        <li>Strain and serve hot.</li>
      </ol>
      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default MasalaChai;