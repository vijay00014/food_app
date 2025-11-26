import React, { useState } from "react";
import { Link } from "react-router-dom";
import rasmalai from "../../assets/rasmalai.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Rasmalai() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Rasmalai",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Rasmalai</h2>
      <img src={rasmalai} alt="Rasmalai" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>Paneer balls (rasgulla)</li>
        <li>1 liter full-fat milk</li>
        <li>1/4 cup sugar</li>
        <li>Cardamom powder</li>
        <li>Saffron strands</li>
        <li>Chopped pistachios and almonds</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Boil milk and reduce to half. Add sugar, saffron, cardamom.</li>
        <li>Add rasgullas and simmer for 5–10 minutes.</li>
        <li>Cool and refrigerate. Garnish with nuts.</li>
      </ol>

      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default Rasmalai;