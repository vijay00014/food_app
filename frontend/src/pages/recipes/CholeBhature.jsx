import React, { useState } from "react";
import { Link } from "react-router-dom";
import choleBhature from "../../assets/chole-bhature.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function CholeBhature() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Chole Bhature",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Chole Bhature</h2>
      <img src={choleBhature} alt="Chole Bhature" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1 cup chickpeas (soaked overnight)</li>
        <li>2 onions, 2 tomatoes, ginger, garlic</li>
        <li>1 tsp turmeric, red chili, coriander powder</li>
        <li>1 tbsp chole masala</li>
        <li>Whole spices: bay leaf, cinnamon, cardamom, cloves</li>
        <li>2 cups all-purpose flour</li>
        <li>2 tbsp yogurt, 1 tsp sugar, 1/2 tsp salt</li>
        <li>Oil for frying</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Boil soaked chickpeas with whole spices until soft.</li>
        <li>Grind onion, tomato, ginger, garlic into paste.</li>
        <li>Sauté paste with spices, add chickpeas, simmer 15 mins.</li>
        <li>Knead dough with flour, yogurt, sugar, salt. Rest 1 hour.</li>
        <li>Roll into discs and deep fry until golden and puffed.</li>
      </ol>

      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default CholeBhature;