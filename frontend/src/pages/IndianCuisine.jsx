import React from "react";
import { Link } from "react-router-dom";

// ✅ All image imports
import samosa from "../assets/samosa.png";
import paneerTikka from "../assets/paneer-tikka.png";
import pakora from "../assets/pakora.png";
import dhokla from "../assets/dhokla.png";
import mulligatawny from "../assets/mulligatawny.png";
import tomatoShorba from "../assets/tomato-shorba.png";
import kachumber from "../assets/kachumber.png";
import sproutSalad from "../assets/sprout-salad.png";
import butterChicken from "../assets/butter-chicken.png";
import biryani from "../assets/biryani.png";
import masalaDosa from "../assets/masala-dosa.png";
import roganJosh from "../assets/rogan-josh.png";
import choleBhature from "../assets/chole-bhature.png";
import raita from "../assets/raita.png";
import papad from "../assets/papad.png";
import pickles from "../assets/pickles.png";
import naan from "../assets/naan.png";
import roti from "../assets/roti.png";
import paratha from "../assets/paratha.png";
import poori from "../assets/poori.png";
import paniPuri from "../assets/Pani-Puri.png";
import pavBhaji from "../assets/Pav-Bhaji.png";
import vadaPav from "../assets/vada-pav.png";
import chaat from "../assets/chaat.png";
import masalaChai from "../assets/Chai.png";
import lassi from "../assets/Laasi.png";
import filterCoffee from "../assets/Filter-Coffe.png";
import gulabJamun from "../assets/Gulab jammun.png";
import rasmalai from "../assets/rasmalai.png";
import jalebi from "../assets/jalebi.png";
import kheer from "../assets/kheer.png";

// ✅ All clickable sections
const sections = [
  {
    title: "Starters / Appetizers",
    items: [
      { name: "Samosa", img: samosa, desc: "Stuffed pastry with spiced potatoes and peas.", link: "/recipes/indian/samosa" },
      { name: "Paneer Tikka", img: paneerTikka, desc: "Grilled marinated paneer cubes.", link: "/recipes/indian/paneer-tikka" },
      { name: "Pakora", img: pakora, desc: "Vegetables dipped in gram flour batter and fried.", link: "/recipes/indian/pakora" },
      { name: "Dhokla", img: dhokla, desc: "Steamed fermented gram flour cake.", link: "/recipes/indian/dhokla" },
      { name: "Pani Puri", img: paniPuri, desc: "Crispy shells filled with tangy water and fillings.", link: "/recipes/indian/pani-puri" },
      { name: "Vada Pav", img: vadaPav, desc: "Spicy potato fritter in a bun.", link: "/recipes/indian/vada-pav" },
      { name: "Pav Bhaji", img: pavBhaji, desc: "Spicy mashed vegetables with buttered buns.", link: "/recipes/indian/pav-bhaji" },
      { name: "Chaat", img: chaat, desc: "Tangy street-style snack.", link: "/recipes/indian/chaat" },
    ],
  },
  {
    title: "Soups & Salads",
    items: [
      { name: "Mulligatawny", img: mulligatawny, desc: "Spiced lentil soup with vegetables.", link: "/recipes/indian/mulligatawny" },
      { name: "Tomato Shorba", img: tomatoShorba, desc: "Indian-style tomato soup.", link: "/recipes/indian/tomato-shorba" },
      { name: "Kachumber", img: kachumber, desc: "Fresh cucumber, tomato, and onion salad.", link: "/recipes/indian/kachumber" },
      { name: "Sprout Salad", img: sproutSalad, desc: "Healthy sprouted lentil salad.", link: "/recipes/indian/sprout-salad" },
    ],
  },
  {
    title: "Main Courses",
    items: [
      { name: "Butter Chicken", img: butterChicken, desc: "Creamy tomato-based chicken curry.", link: "/recipes/indian/butter-chicken" },
      { name: "Biryani", img: biryani, desc: "Fragrant rice with spices and meat or vegetables.", link: "/recipes/indian/biryani" },
      { name: "Masala Dosa", img: masalaDosa, desc: "Crispy rice crepe filled with spiced potatoes.", link: "/recipes/indian/masala-dosa" },
      { name: "Rogan Josh", img: roganJosh, desc: "Spicy Kashmiri lamb curry.", link: "/recipes/indian/rogan-josh" },
      { name: "Chole Bhature", img: choleBhature, desc: "Spicy chickpeas with deep-fried bread.", link: "/recipes/indian/chole-bhature" },
    ],
  },
  {
    title: "Sides & Breads",
    items: [
      { name: "Raita", img: raita, desc: "Yogurt with cucumber and spices.", link: "/recipes/indian/raita" },
      { name: "Papad", img: papad, desc: "Crispy lentil wafers.", link: "/recipes/indian/papad" },
      { name: "Pickles", img: pickles, desc: "Spicy preserved vegetables.", link: "/recipes/indian/pickles" },
      { name: "Naan", img: naan, desc: "Soft leavened flatbread.", link: "/recipes/indian/naan" },
      { name: "Roti", img: roti, desc: "Whole wheat flatbread.", link: "/recipes/indian/roti" },
      { name: "Paratha", img: paratha, desc: "Layered and pan-fried flatbread.", link: "/recipes/indian/paratha" },
      { name: "Poori", img: poori, desc: "Puffed deep-fried bread.", link: "/recipes/indian/poori" },
    ],
  },
  {
    title: "Drinks",
    items: [
      { name: "Masala Chai", img: masalaChai, desc: "Spiced Indian tea.", link: "/recipes/indian/masala-chai" },
      { name: "Lassi", img: lassi, desc: "Sweet or salty yogurt drink.", link: "/recipes/indian/lassi" },
      { name: "Filter Coffee", img: filterCoffee, desc: "South Indian-style strong coffee.", link: "/recipes/indian/filter-coffee" },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "Gulab Jamun", img: gulabJamun, desc: "Milk balls soaked in sugar syrup.", link: "/recipes/indian/gulab-jamun" },
      { name: "Rasmalai", img: rasmalai, desc: "Paneer balls in saffron milk.", link: "/recipes/indian/rasmalai" },
      { name: "Jalebi", img: jalebi, desc: "Fried spirals soaked in syrup.", link: "/recipes/indian/jalebi" },
      { name: "Kheer", img: kheer, desc: "Rice pudding with milk and cardamom.", link: "/recipes/indian/kheer" },
    ],
  },
];

function IndianCuisine({ recipes = [] }) {
  return (
    <div className="min-h-screen bg-background px-6 py-12 text-muted font-sans">
      <h2 className="text-3xl font-bold text-primary mb-8 text-center">Indian Cuisine</h2>

      {recipes.length > 0 && (
        <section className="mb-12">
          <h3 className="text-xl font-semibold text-primary-dark mb-6">From Database</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {recipes.map((item, i) => (
              <div key={i} className="bg-white rounded-xl shadow-soft p-4">
                <h4 className="text-lg font-bold text-primary-dark text-center">{item.title}</h4>
                <p className="text-sm text-muted text-center">{item.ingredients}</p>
                <p className="text-sm text-muted text-center">{item.instructions}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      
      {sections.map((section, idx) => (
        <section key={idx} className="mb-12">
          <h3 className="text-xl font-semibold text-primary-dark mb-6">{section.title}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {section.items.map((item, i) => {
              const CardContent = (
                <>
                  <img src={item.img} alt={item.name} className="w-full h-40 object-cover rounded-lg mb-3" />
                  <h4 className="text-lg font-bold text-primary-dark text-center">{item.name}</h4>
                  <p className="text-sm text-muted text-center">{item.desc}</p>
                </>
              );

              return item.link ? (
                <Link
                  to={item.link}
                  key={i}
                  className="block bg-white rounded-xl shadow-soft p-4 hover:shadow-lg transition"
                >
                  {CardContent}
                </Link>
              ) : (
                <div key={i} className="bg-white rounded-xl shadow-soft p-4">
                  {CardContent}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default IndianCuisine;
