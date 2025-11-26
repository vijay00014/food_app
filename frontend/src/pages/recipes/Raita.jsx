import React, { useState } from "react";
import { Link } from "react-router-dom";
import raita from "../../assets/raita.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Raita() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Raita",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Raita</h2>
      <img src={raita} alt="Raita" className="w-full max-w-md mx-auto rounded-lg mb-6" />
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1 cup thick yogurt</li>
        <li>1/2 cucumber, grated</li>
        <li>1/2 tsp roasted cumin powder</li>
        <li>Salt, chopped coriander</li>
      </ul>
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Whisk yogurt until smooth.</li>
        <li>Add cucumber, cumin, salt, and coriander.</li>
        <li>Mix well and chill before serving.</li>
      </ol>
      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default Raita;