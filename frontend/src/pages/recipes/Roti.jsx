import React, { useState } from "react";
import { Link } from "react-router-dom";
import roti from "../../assets/roti.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Roti() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Roti",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Roti</h2>
      <img src={roti} alt="Roti" className="w-full max-w-md mx-auto rounded-lg mb-6" />
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>2 cups whole wheat flour</li>
        <li>Water for kneading</li>
        <li>Pinch of salt (optional)</li>
      </ul>
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Knead flour and water into a soft dough. Rest 30 mins.</li>
        <li>Roll into thin circles.</li>
        <li>Cook on hot tawa until brown spots appear. Flip and press gently.</li>
        <li>Serve warm with curry or sabzi.</li>
      </ol>
      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default Roti;