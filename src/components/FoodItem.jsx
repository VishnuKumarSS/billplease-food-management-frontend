import { money } from "@/lib/format";

import Dish from "./Dish";
import Stepper from "./Stepper";

/** One dish on the menu. Without `onChange` it only shows the dish. */
const FoodItem = ({ item, quantity = 0, onChange, disabled }) => (
  <article className={`flex h-full flex-col p-4 md:p-5 ${quantity > 0 ? "bg-secondary" : ""}`}>
    <Dish name={item.name} className="mx-auto mb-4 w-full max-w-[136px]" />
    <h3 className="break-words">{item.name}</h3>
    <p className="mb-3 break-words text-[15px] leading-snug text-muted-foreground">{item.description}</p>
    <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
      <p className="leading-tight">
        <span className="block text-lg font-medium leading-tight">{money(item.price)}</span>
        {item.quantity_available > 0 && (
          <span className="text-[15px] text-muted-foreground">{item.quantity_available} left</span>
        )}
      </p>
      {onChange && (
        <Stepper
          name={item.name}
          quantity={quantity}
          available={item.quantity_available}
          onChange={(by) => onChange(item, by)}
          disabled={disabled}
        />
      )}
    </div>
  </article>
);

export default FoodItem;
