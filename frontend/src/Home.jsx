import React from "react";
import { Link } from "react-router-dom";

// ✅ Correct image imports from your assets folder
import chefPizza from "./assets/chef-pizza.png";
import chickenWings from "./assets/Chicken wings.png";
import chinese from "./assets/Chinese.png";
import churros from "./assets/Churros.png";
import heartPizza from "./assets/Heart pizza.png";

function Home() {
  const dishes = [
    { name: "Chicken Wings", img: chickenWings },
    { name: "Chinese", img: chinese },
    { name: "Churros", img: churros },
    { name: "Heart Pizza", img: heartPizza },
  ];

  return (
    <div className="min-h-screen bg-background text-muted font-sans">
      

      {/* 🟨 Hero Section */}
      <section className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 py-12 px-4 animate-fade-in">
        {/* Left Side: Text */}
        <div className="text-left max-w-xl">
          <h2 className="text-4xl font-extrabold text-primary-dark mb-4">
            Cook Like a Pro with Our <span className="text-yellow-500">Easy</span> and <span className="text-yellow-500">Tasty</span> Recipes
          </h2>
          <p className="text-lg text-muted mb-6">
            From quick and easy meals to gourmet delights, we have something for every taste and occasion.
          </p>
          <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-full shadow-soft">
            Explore All Recipes
          </button>
        </div>

        {/* Right Side: Chef Image */}
        <div className="w-full max-w-md">
          <img
            src={chefPizza}
            alt="Chef holding pizza"
            className="rounded-lg shadow-soft"
          />
        </div>
      </section>

      {/* 🟨 Dish Gallery Section */}
      <section className="py-12 px-6">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">
          Popular Recipes You Can't Miss
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {dishes.map((dish, index) => (
            <div key={index} className="bg-white rounded-xl shadow-soft p-4">
              <img
                src={dish.img}
                alt={dish.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-primary-dark text-center">
                {dish.name}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
