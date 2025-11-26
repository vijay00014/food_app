import React, { useState } from "react";
import { Link } from "react-router-dom";
import gulabJamun from "../../assets/Gulab jammun.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function GulabJamun() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Gulab Jamun",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Gulab Jamun</h2>
      <img src={gulabJamun} alt="Gulab Jamun" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1 cup milk powder</li>
        <li>1/4 cup all-purpose flour</li>
        <li>2 tbsp ghee</li>
        <li>1/4 cup warm milk</li>
        <li>1/4 tsp baking soda</li>
        <li>Oil for frying</li>
        <li>Sugar syrup with cardamom and rose water</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Make dough with milk powder, flour, ghee, soda, and milk.</li>
        <li>Shape into smooth balls. Fry on low heat until golden.</li>
        <li>Soak in warm sugar syrup for 2–3 hours.</li>
        <li>Serve warm or chilled.</li>
      </ol>

      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default GulabJamun;