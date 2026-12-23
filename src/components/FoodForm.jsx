import { useState } from "react";
import { Link } from "react-router-dom";

import { reason } from "@services/api";

import Field, { Problem } from "./Field";
import FoodItem from "./FoodItem";
import PageTitle from "./PageTitle";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

/** The form behind both "Add a dish" and "Edit a dish". */
const FoodForm = ({ title, action, start, onSave }) => {
  const [formData, setFormData] = useState(start);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSave(formData);
    } catch (error) {
      setError(reason(error, "The dish wasn't saved. Try again."));
    }
  };

  const field = (id) => ({ id, value: formData[id], onChange: handleChange });

  return (
    <main className="flex flex-1 flex-col">
      <PageTitle>{title}</PageTitle>
      <div className="grid flex-1 md:grid-cols-[minmax(0,1fr)_380px]">
        <form onSubmit={handleSubmit} className="grid w-full max-w-xl content-start gap-5 px-5 py-8 md:px-8">
          <Problem>{error}</Problem>
          <Field label="Name" {...field("name")} maxLength={255} />
          <Field label="Description" as={Textarea} {...field("description")} />
          <div className="grid grid-cols-2 gap-4">
            <Field label="Price in ₹" type="number" min="0" step="0.01" {...field("price")} />
            <Field label="Available" type="number" min="0" {...field("quantity_available")} />
          </div>
          <div className="mt-2 flex gap-3">
            <Button type="submit">{action}</Button>
            <Button asChild variant="outline">
              <Link to="/manage-food-items">Cancel</Link>
            </Button>
          </div>
        </form>
        <aside className="border-t bg-secondary p-5 md:border-l md:border-t-0 md:p-8">
          <p className="mb-3 text-muted-foreground">On the menu</p>
          <div className="max-w-64 border-2 border-foreground bg-card">
            <FoodItem
              item={{
                ...formData,
                name: formData.name || "Name",
                description: formData.description || "Description",
                price: formData.price || 0,
              }}
            />
          </div>
          <p className="mt-3 max-w-64 text-muted-foreground">The picture follows the name.</p>
        </aside>
      </div>
    </main>
  );
};

export default FoodForm;
