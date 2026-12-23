import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { api, auth } from "@services/api";

import { Problem } from "./Field";
import FoodForm from "./FoodForm";
import PageTitle from "./PageTitle";

const UpdateFoodItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/food/food-items/${id}/`, auth())
      .then((response) => setItem(response.data))
      .catch(() => setError("This dish didn't load. Refresh the page to try again."));
  }, [id]);

  const handleSave = async (formData) => {
    await api.put(`/food/food-items/${id}/`, formData, auth());
    navigate("/manage-food-items");
  };

  if (!item) {
    return (
      <main className="flex-1">
        <PageTitle>Edit a dish</PageTitle>
        <Problem className="mx-5 mt-6 md:mx-8">{error}</Problem>
      </main>
    );
  }
  return <FoodForm title="Edit a dish" action="Save changes" start={item} onSave={handleSave} />;
};

export default UpdateFoodItem;
