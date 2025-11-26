import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./Home";
import Recipe from "./pages/Recipe";
import IndianCuisine from "./pages/IndianCuisine";
import SignIn from "./SignIn";
import SignUp from "./SignUp";

// ✅ Axios setup
import React, { useEffect, useState } from "react";
import axios from "axios";

// ✅ Individual recipe pages
import PaneerTikka from "./pages/recipes/PaneerTikka";
import Samosa from "./pages/recipes/Samosa";
import Biryani from "./pages/recipes/Biryani";
import MasalaDosa from "./pages/recipes/MasalaDosa";
import GulabJamun from "./pages/recipes/GulabJamun";
import CholeBhature from "./pages/recipes/CholeBhature";
import Pakora from "./pages/recipes/Pakora";
import Rasmalai from "./pages/recipes/Rasmalai";
import Jalebi from "./pages/recipes/Jalebi";
import Kheer from "./pages/recipes/Kheer";
import ButterChicken from "./pages/recipes/ButterChicken";
import Chaat from "./pages/recipes/Chaat";
import Dhokla from "./pages/recipes/Dhokla";
import FilterCoffee from "./pages/recipes/FilterCoffee";
import Kachumber from "./pages/recipes/Kachumber";
import Lassi from "./pages/recipes/Lassi";
import MasalaChai from "./pages/recipes/MasalaChai";
import Mulligatawny from "./pages/recipes/Mulligatawny";
import Naan from "./pages/recipes/Naan";
import PaniPuri from "./pages/recipes/PaniPuri";
import Papad from "./pages/recipes/Papad";
import Paratha from "./pages/recipes/Paratha";
import PavBhaji from "./pages/recipes/PavBhaji";
import Pickles from "./pages/recipes/Pickles";
import Raita from "./pages/recipes/Raita";
import RoganJosh from "./pages/recipes/RoganJosh";
import Poori from "./pages/recipes/Poori";
import Roti from "./pages/recipes/Roti";
import SproutSalad from "./pages/recipes/SproutSalad";
import TomatoShorba from "./pages/recipes/TomatoShorba";
import VadaPav from "./pages/recipes/VadaPav";

function App() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8081/api/recipes/cuisine/Indian")
      .then((res) => setRecipes(res.data))
      .catch((err) => console.error("Error fetching recipes:", err));
  }, []);

  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipe />} />
          <Route
            path="/recipes/indian"
            element={
              <IndianCuisine recipes={recipes} />
            }
          />

          {/* ✅ Individual recipe routes */}
          <Route path="/recipes/indian/paneer-tikka" element={<PaneerTikka />} />
          <Route path="/recipes/indian/samosa" element={<Samosa />} />
          <Route path="/recipes/indian/biryani" element={<Biryani />} />
          <Route path="/recipes/indian/masala-dosa" element={<MasalaDosa />} />
          <Route path="/recipes/indian/gulab-jamun" element={<GulabJamun />} />
          <Route path="/recipes/indian/chole-bhature" element={<CholeBhature />} />
          <Route path="/recipes/indian/pakora" element={<Pakora />} />
          <Route path="/recipes/indian/rasmalai" element={<Rasmalai />} />
          <Route path="/recipes/indian/jalebi" element={<Jalebi />} />
          <Route path="/recipes/indian/kheer" element={<Kheer />} />
          <Route path="/recipes/indian/butter-chicken" element={<ButterChicken />} />
          <Route path="/recipes/indian/chaat" element={<Chaat />} />
          <Route path="/recipes/indian/dhokla" element={<Dhokla />} />
          <Route path="/recipes/indian/filter-coffee" element={<FilterCoffee />} />
          <Route path="/recipes/indian/kachumber" element={<Kachumber />} />
          <Route path="/recipes/indian/lassi" element={<Lassi />} />
          <Route path="/recipes/indian/masala-chai" element={<MasalaChai />} />
          <Route path="/recipes/indian/mulligatawny" element={<Mulligatawny />} />
          <Route path="/recipes/indian/naan" element={<Naan />} />
          <Route path="/recipes/indian/pani-puri" element={<PaniPuri />} />
          <Route path="/recipes/indian/papad" element={<Papad />} />
          <Route path="/recipes/indian/paratha" element={<Paratha />} />
          <Route path="/recipes/indian/pav-bhaji" element={<PavBhaji />} />
          <Route path="/recipes/indian/pickles" element={<Pickles />} />
          <Route path="/recipes/indian/raita" element={<Raita />} />
          <Route path="/recipes/indian/rogan-josh" element={<RoganJosh />} />
          <Route path="/recipes/indian/poori" element={<Poori />} />
          <Route path="/recipes/indian/roti" element={<Roti />} />
          <Route path="/recipes/indian/sprout-salad" element={<SproutSalad />} />
          <Route path="/recipes/indian/tomato-shorba" element={<TomatoShorba />} />
          <Route path="/recipes/indian/vada-pav" element={<VadaPav />} />

          {/* ✅ Auth routes */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
