import React, { useState } from "react";
import { Link } from "react-router-dom";
import filterCoffee from "../../assets/Filter-Coffe.png";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function FilterCoffee() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    try {
      await addDoc(collection(db, "userRecipes"), {
        dish: "Filter Coffee",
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
      <h2 className="text-3xl font-bold text-primary mb-4 text-center">Filter Coffee</h2>
      <img src={filterCoffee} alt="Filter Coffee" className="w-full max-w-md mx-auto rounded-lg mb-6" />

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🧂 Ingredients</h3>
      <ul className="list-disc list-inside text-muted mb-6">
        <li>2 tbsp South Indian filter coffee powder</li>
        <li>1/2 cup water</li>
        <li>1 cup milk</li>
        <li>Sugar to taste</li>
      </ul>

      <h3 className="text-xl font-semibold text-primary-dark mb-2">🔥 Procedure</h3>
      <ol className="list-decimal list-inside text-muted space-y-2 mb-12">
        <li>Place coffee powder in filter. Pour hot water and let it drip.</li>
        <li>Boil milk and sugar. Mix with decoction.</li>
        <li>Pour back and forth for froth. Serve hot.</li>
      </ol>

      {/* Feedback form and navigation same as previous pages */}
    </div>
  );
}

export default FilterCoffee;