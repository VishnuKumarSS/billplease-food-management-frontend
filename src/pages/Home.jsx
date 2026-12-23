import { Link } from "react-router-dom";

import Bill from "@components/Bill";
import { Problem } from "@components/Field";
import FoodItem from "@components/FoodItem";
import Pages from "@components/Pages";
import PageTitle from "@components/PageTitle";
import { Button } from "@components/ui/button";
import { useCart } from "@hooks/useCart";
import { usePaged } from "@hooks/usePaged";

import { cartLines, money, total } from "@/lib/format";

/** The menu on the left, and the bill printing out on the right. */
function Home() {
  const { rows, error, ...paging } = usePaged("/food/food-items/", 12);
  const { items, change, error: cartError } = useCart();
  const lines = cartLines(items ?? []);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <main className="flex flex-1 flex-col">
      <PageTitle>Menu</PageTitle>
      <div className="grid flex-1 md:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <Problem className="mx-5 my-4 md:mx-8">{error || cartError}</Problem>
          {rows?.length === 0 && <p className="px-5 py-6 md:px-8">The menu is empty right now.</p>}
          <ul className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {rows?.map((item) => (
              <li key={item.id} className="border-b border-r">
                <FoodItem
                  item={item}
                  quantity={lines.find((line) => line.id === item.id)?.quantity}
                  onChange={change}
                  disabled={!items}
                />
              </li>
            ))}
          </ul>
          <Pages {...paging} />
        </div>

        <aside className="-ml-px border-l bg-secondary px-9 pb-9 max-md:hidden">
          <div className="sticky top-7">
            <div className="slot" aria-hidden="true" />
            <Bill fresh title="Your bill" lines={lines} empty="Add something from the menu.">
              {count > 0 && (
                <Button asChild className="mt-5 w-full">
                  <Link to="/cart">Go to cart</Link>
                </Button>
              )}
            </Bill>
          </div>
        </aside>
      </div>

      {count > 0 && (
        <Link
          to="/cart"
          className="sticky bottom-0 flex justify-between border-t-2 border-foreground bg-primary px-5 py-4 font-medium text-primary-foreground md:hidden"
        >
          <span>
            {count} {count === 1 ? "item" : "items"}, {money(total(lines))}
          </span>
          <span className="underline underline-offset-4">Go to cart</span>
        </Link>
      )}
    </main>
  );
}

export default Home;
