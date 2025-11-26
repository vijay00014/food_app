import React, { useState } from "react";
import { Link } from "react-router-dom";
import pickles from "../../assets/pickles.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Pickles() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Pickles",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Indian Pickles</h2>
      <img src={pickles} alt="Pickles" className="w-full max-w-md mx-auto rounded-lg mb-6" />
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>Raw mango or lemon pieces</li>
        <li>Mustard seeds, fenugreek seeds</li>
        <li>Red chili powder, turmeric, salt</li>
        <li>Asafoetida, mustard oil</li>
      </ul>
      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Dry mango/lemon pieces in sun for a day.</li>
        <li>Mix spices and heat mustard oil until smoking.</li>
        <li>Cool oil, mix with spices and fruit.</li>
        <li>Store in airtight jar. Let mature for 3–5 days.</li>
      </ol>
      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default Pickles;