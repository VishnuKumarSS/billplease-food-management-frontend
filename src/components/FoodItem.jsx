import { money } from "@/lib/format";

import Dish from "./Dish";
import Stepper from "./Stepper";

/** One dish on the menu. Without `onChange` it only shows the dish. */
const FoodItem = ({ item, quantity = 0, onChange, disabled }) => {
  const left = item.quantity_available;
  const soldOut = left !== "" && left <= 0;

  return (
    <article className="flex h-full flex-col p-4 md:p-5">
      <Dish name={item.name} className={`mx-auto mb-4 w-full max-w-[148px] ${soldOut ? "opacity-60 grayscale" : ""}`} />
      <div className="flex flex-wrap items-baseline gap-x-3 text-lg font-medium leading-tight">
        <h3 className="min-w-0 flex-[1_1_6rem] break-words">{item.name}</h3>
        <span>{money(item.price)}</span>
      </div>
      <p className="mb-4 mt-1 break-words text-[15px] leading-snug text-muted-foreground">{item.description}</p>
      <div className="mt-auto flex min-h-10 items-center justify-between gap-2">
        <span className="text-[15px] text-muted-foreground">{!soldOut && left !== "" && `${left} left`}</span>
        {onChange ? (
          <Stepper
            filled
            name={item.name}
            quantity={quantity}
            available={left}
            onChange={(by) => onChange(item, by)}
            disabled={disabled}
          />
        ) : (
          soldOut && <span className="text-destructive">Sold out</span>
        )}
      </div>
    </article>
  );
};

export default FoodItem;
