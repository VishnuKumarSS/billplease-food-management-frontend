import { money } from "@/lib/format";

import Stepper from "./Stepper";

/** One line of the menu. */
const FoodItem = ({ item, quantity, onChange, disabled }) => (
  <li className="flex items-center gap-4 border-b px-5 py-3.5 md:px-8">
    <div className="min-w-0 flex-1">
      <h3 className="break-words">{item.name}</h3>
      <p className="break-words text-muted-foreground">
        {item.description}
        {item.quantity_available > 0 && (
          <span className="whitespace-nowrap">, {item.quantity_available} left</span>
        )}
      </p>
    </div>
    <span className="text-lg font-medium">{money(item.price)}</span>
    <span className="flex w-[108px] justify-end">
      <Stepper
        name={item.name}
        quantity={quantity}
        available={item.quantity_available}
        onChange={(by) => onChange(item, by)}
        disabled={disabled}
      />
    </span>
  </li>
);

export default FoodItem;
