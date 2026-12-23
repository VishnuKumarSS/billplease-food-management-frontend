import { useEffect, useRef, useState } from "react";

import { api, auth } from "@services/api";

/** The signed-in user's cart. `items` is null until it has loaded. */
export function useCart() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const busy = useRef(false);

  useEffect(() => {
    api
      .get("/orders/cart/", auth())
      .then(({ data }) => setItems(data.items))
      .catch(() => setError("Your cart didn't load. Refresh the page to try again."));
  }, []);

  /** Runs one request at a time, so quick clicks can't go past what's available. */
  const once = async (task, message) => {
    if (busy.current) return;
    busy.current = true;
    try {
      const result = await task();
      setError("");
      return result;
    } catch {
      setError(message);
    } finally {
      busy.current = false;
    }
  };

  const change = (food, by) =>
    once(async () => {
      await api.post("/orders/cart/items/", { food_item: food.id, quantity: by }, auth());
      setItems((now) =>
        now.some((line) => line.food_item.id === food.id)
          ? now
              .map((line) =>
                line.food_item.id === food.id
                  ? { ...line, quantity: line.quantity + by }
                  : line
              )
              .filter((line) => line.quantity > 0)
          : [...now, { food_item: food, quantity: by }]
      );
    }, "That didn't save. Try again.");

  const placeOrder = () =>
    once(async () => {
      const { data } = await api.post(
        "/orders/orders/",
        {
          items: items.map(({ food_item, quantity }) => ({
            food_item: food_item.id,
            quantity,
          })),
        },
        auth()
      );
      setItems([]);
      return data;
    }, "The order wasn't placed. Try again.");

  return { items, change, placeOrder, error };
}
