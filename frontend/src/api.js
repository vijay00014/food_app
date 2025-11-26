import axios from "axios";

const BASE_URL = "http://localhost:9090/api/recipes";

export const fetchRecipesByCuisine = async (cuisine) => {
  try {
    const response = await axios.get(`${BASE_URL}/cuisine/${cuisine}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
};