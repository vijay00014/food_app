import React, { useState } from "react";
import { Link } from "react-router-dom";
import papad from "../../assets/papad.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Papad() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Papad",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Papad</h2>
      <img src={papad} alt="Papad" className="w-full max-w-md mx-auto rounded-lg mb-6" />
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>Store-bought urad dal papads</li>
        <li>Oil for frying or dry roasting</li>
        <li>Optional: chili powder, chaat masala, lemon juice</li>
      </ul>
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Fry papads in hot oil or roast over flame/tawa.</li>
        <li>Sprinkle spices or drizzle lemon juice if desired.</li>
        <li>Serve as a crunchy side or snack.</li>
      </ol>
      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default Papad;