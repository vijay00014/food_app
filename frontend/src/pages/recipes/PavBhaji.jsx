import React, { useState } from "react";
import { Link } from "react-router-dom";
import pavBhaji from "../../assets/Pav-Bhaji.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function PavBhaji() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Pav Bhaji",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Pav Bhaji</h2>
      <img src={pavBhaji} alt="Pav Bhaji" className="w-full max-w-md mx-auto rounded-lg mb-6" />
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>2 potatoes, 1 cup cauliflower, 1/2 cup peas</li>
        <li>1 onion, 1 tomato, 1 green chili</li>
        <li>1 tbsp ginger-garlic paste</li>
        <li>2 tbsp pav bhaji masala</li>
        <li>Butter, salt, lemon juice</li>
        <li>Pav buns</li>
      </ul>
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Boil and mash vegetables.</li>
        <li>Sauté onion, chili, ginger-garlic paste, and tomato.</li>
        <li>Add mashed veggies, pav bhaji masala, butter, and salt.</li>
        <li>Simmer and mash further. Toast pav buns with butter.</li>
        <li>Serve hot with lemon and chopped onions.</li>
      </ol>
      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default PavBhaji;