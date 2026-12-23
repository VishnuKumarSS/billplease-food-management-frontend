import { money, total } from "@/lib/format";

import Dish from "./Dish";
import Stepper from "./Stepper";

/**
 * A printed bill. Pass `onChange` to let people change the quantities on it, and
 * `fresh` when lines can appear while people watch, so each one prints. `plated`
 * lays the dishes out at the top.
 */
const Bill = ({ title, note, lines, onChange, empty, children, hatched = false, fresh = false, plated = false }) => (
  <section className="bill">
    {hatched && <i className="hatch" aria-hidden="true" />}
    <div className="flex items-baseline justify-between gap-4 pb-4">
      <h2>{title}</h2>
      {note && <p className="text-right text-[15px] text-muted-foreground">{note}</p>}
    </div>
    {plated && lines.length > 0 && (
      <div className="flex flex-wrap gap-x-1.5 gap-y-1 pb-4">
        {lines.map((line) => (
          <Dish key={line.id} name={line.name} className="w-14" />
        ))}
      </div>
    )}
    {lines.length === 0 ? (
      <div className="bill-rule flex items-center gap-4 pt-5">
        <Dish className="w-16" />
        <p className="text-muted-foreground">{empty}</p>
      </div>
    ) : (
      <>
        <ul className={`bill-rule py-4 ${onChange ? "space-y-3" : "space-y-2"}`}>
          {lines.map((line) => (
            <li key={line.id} className={`flex items-center gap-3 ${fresh ? "bill-line" : ""}`}>
              {onChange ? (
                <Dish name={line.name} className="w-11 max-sm:hidden" />
              ) : (
                <span className="w-5 shrink-0 text-muted-foreground">{line.quantity}</span>
              )}
              <span className="min-w-0 flex-1 break-words">{line.name}</span>
              {onChange && (
                <Stepper
                  name={line.name}
                  quantity={line.quantity}
                  available={line.food.quantity_available}
                  onChange={(by) => onChange(line.food, by)}
                />
              )}
              <span className={onChange ? "w-16 text-right" : ""}>{money(line.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="bill-rule flex items-baseline justify-between pt-4 text-[22px] font-medium">
          <span>Total</span>
          <span>{money(total(lines))}</span>
        </p>
      </>
    )}
    {children}
  </section>
);

export default Bill;
