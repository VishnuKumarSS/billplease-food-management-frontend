import { useState } from "react";
import { Link } from "react-router-dom";

import Bill from "@components/Bill";
import Counter from "@components/Counter";
import { Problem } from "@components/Field";
import PageTitle from "@components/PageTitle";
import { Button } from "@components/ui/button";
import { useCart } from "@hooks/useCart";

import { cartLines, orderLines, when } from "@/lib/format";

const Cart = () => {
  const { items, change, placeOrder, error } = useCart();
  const [placed, setPlaced] = useState(null);

  const handlePlaceOrder = async () => {
    const order = await placeOrder();
    if (order) setPlaced(order);
  };

  return (
    <main className="flex flex-1 flex-col">
      <PageTitle>{placed ? "Order placed" : "Cart"}</PageTitle>
      <Problem className="mx-5 my-4 md:mx-8">{error}</Problem>
      <Counter>
        {placed ? (
          <>
            <Bill
              hatched
              pictures
              title={`Order ${placed.id}`}
              note={placed.created_at && when(placed.created_at)}
              lines={orderLines(placed)}
            />
            <div className="mt-6 flex flex-wrap gap-3 px-6">
              <Button asChild>
                <Link to="/orders">See your orders</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/">Back to the menu</Link>
              </Button>
            </div>
          </>
        ) : (
          items && (
            <Bill
              hatched
              pictures
              title="Your bill"
              lines={cartLines(items)}
              onChange={change}
              empty="Your cart is empty."
            >
              {items.length > 0 ? (
                <Button onClick={handlePlaceOrder} size="lg" className="mt-6 w-full">
                  Place order
                </Button>
              ) : (
                <Button asChild className="mt-5">
                  <Link to="/">See the menu</Link>
                </Button>
              )}
            </Bill>
          )
        )}
      </Counter>
    </main>
  );
};

export default Cart;
