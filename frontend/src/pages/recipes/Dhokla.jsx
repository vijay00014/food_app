import React, { useState } from "react";
import { Link } from "react-router-dom";
import dhokla from "../../assets/dhokla.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Dhokla() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Dhokla",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Dhokla</h2>
      <img src={dhokla} alt="Dhokla" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>1 cup gram flour (besan)</li>
        <li>1/2 cup yogurt</li>
        <li>1 tsp ginger paste</li>
        <li>1 tsp ENO fruit salt</li>
        <li>Salt, turmeric, sugar</li>
        <li>Mustard seeds, curry leaves, green chilies</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Mix besan, yogurt, ginger, turmeric, salt, sugar. Rest 15 mins.</li>
        <li>Add ENO, mix gently, pour into greased steamer tray.</li>
        <li>Steam for 15–20 minutes. Cool slightly.</li>
        <li>Temper mustard seeds, curry leaves, chilies. Pour over dhokla.</li>
      </ol>

      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default Dhokla;