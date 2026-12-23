import { useNavigate } from "react-router-dom";

import { api, auth } from "@services/api";

import FoodForm from "./FoodForm";

const EMPTY = { name: "", description: "", price: "", quantity_available: "" };

const AddFoodItem = () => {
  const navigate = useNavigate();

  const handleSave = async (formData) => {
    await api.post("/food/food-items/", formData, auth());
    navigate("/manage-food-items");
  };

  return <FoodForm title="Add a dish" action="Add dish" start={EMPTY} onSave={handleSave} />;
};

export default AddFoodItem;
