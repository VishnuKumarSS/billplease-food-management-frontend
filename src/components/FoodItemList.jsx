import { useState } from "react";
import { Link } from "react-router-dom";

import { usePaged } from "@hooks/usePaged";
import { api, auth } from "@services/api";

import { money } from "@/lib/format";
import Dish from "./Dish";
import { Problem } from "./Field";
import Pages from "./Pages";
import PageTitle from "./PageTitle";
import { Button } from "./ui/button";

const FoodItemList = () => {
  const { rows, setRows, error, ...paging } = usePaged("/food/food-items/", 10);
  const [asking, setAsking] = useState(null);
  const [problem, setProblem] = useState("");

  const handleDelete = async (id) => {
    try {
      await api.delete(`/food/food-items/${id}/`, auth());
      setRows((now) => now.filter((item) => item.id !== id));
      setProblem("");
    } catch {
      setProblem("The dish wasn't deleted. Try again.");
    }
    setAsking(null);
  };

  return (
    <main className="flex-1">
      <PageTitle
        action={
          <Button asChild>
            <Link to="/add-food-item">Add a dish</Link>
          </Button>
        }
      >
        Manage menu
      </PageTitle>
      <Problem className="mx-5 my-4 md:mx-8">{error || problem}</Problem>
      {rows?.length === 0 && <p className="px-5 py-6 md:px-8">There are no dishes yet.</p>}
      {rows?.length > 0 && (
        <table className="w-full max-md:block">
          <thead className="bg-secondary text-left max-md:hidden">
            <tr className="border-b [&>th]:px-4 [&>th]:py-2.5 [&>th]:font-medium">
              <th className="!pl-8">Dish</th>
              <th className="!text-right">Price</th>
              <th className="!text-right">Left</th>
              <th className="!text-right">Sold</th>
              <th className="!pr-8">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="max-md:block">
            {rows.map((item) => (
              <tr
                key={item.id}
                className="border-b max-md:flex max-md:flex-wrap max-md:items-center max-md:gap-x-4 max-md:gap-y-2 max-md:px-5 max-md:py-4 md:[&>td]:px-4 md:[&>td]:py-3"
              >
                <td className="max-md:w-full md:!pl-8">
                  <div className="flex items-center gap-4">
                    <Dish name={item.name} className="w-12" />
                    <div className="min-w-0">
                      <h3 className="[overflow-wrap:anywhere]">{item.name}</h3>
                      <p className="text-muted-foreground [overflow-wrap:anywhere]">{item.description}</p>
                    </div>
                  </div>
                </td>
                <td className="text-right font-medium">{money(item.price)}</td>
                <td className={`text-right ${item.quantity_available > 0 ? "" : "text-destructive"}`}>
                  {item.quantity_available}
                  <span className="md:hidden"> left</span>
                </td>
                <td className="text-right">
                  {item.quantity_sold}
                  <span className="md:hidden"> sold</span>
                </td>
                <td className="max-md:w-full md:!pr-8">
                  <div className="flex gap-2 md:justify-end">
                    {asking === item.id ? (
                      <>
                        <Button variant="destructive" size="sm" autoFocus onClick={() => handleDelete(item.id)}>
                          Yes, delete
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setAsking(null)}>
                          Keep
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button asChild variant="outline" size="sm">
                          <Link to={`/update-food-item/${item.id}`} aria-label={`Edit ${item.name}`}>
                            Edit
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive"
                          aria-label={`Delete ${item.name}`}
                          onClick={() => setAsking(item.id)}
                        >
                          Delete
                        </Button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <Pages {...paging} />
    </main>
  );
};

export default FoodItemList;
