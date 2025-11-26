import React from "react";
import { Link } from "react-router-dom";

// ✅ Importing cuisine images
import indian from "../assets/Indian.png";
import thai from "../assets/Thai.png";
import korean from "../assets/Korean.png";
import italian from "../assets/Italian.png";
import spanish from "../assets/Spanish.png";
import mexican from "../assets/Mexican.png";

function Recipe() {
  const cuisines = [
    { name: "Indian", img: indian, path: "/recipes/indian" },
    { name: "Thai", img: thai, path: "#" },
    { name: "Korean", img: korean, path: "#" },
    { name: "Italian", img: italian, path: "#" },
    { name: "Spanish", img: spanish, path: "#" },
    { name: "Mexican", img: mexican, path: "#" },
  ];

  return (
    <div className="min-h-screen bg-background px-6 py-12 text-muted font-sans">
      <h2 className="text-3xl font-bold text-primary mb-8 text-center">🍽️ Explore Cuisines</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {cuisines.map((cuisine, index) => (
          <Link
            to={cuisine.path}
            key={index}
            className="block bg-white rounded-xl shadow-soft p-4 hover:shadow-lg transition"
          >
            <img
              src={cuisine.img}
              alt={cuisine.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-primary-dark text-center">
              {cuisine.name}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Recipe;