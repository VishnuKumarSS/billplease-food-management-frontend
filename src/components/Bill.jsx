import { money, total } from "@/lib/format";

import Dish from "./Dish";
import Stepper from "./Stepper";

/**
 * A printed bill. Pass `onChange` to let people change the quantities on it, and
 * `fresh` when lines can appear while people watch, so each one prints. `pictures`
 * draws each dish beside its name.
 */
const Bill = ({ title, note, lines, onChange, empty, children, hatched = false, fresh = false, pictures = false }) => (
  <section className="bill">
    {hatched && <i className="hatch" aria-hidden="true" />}
    <div className="flex items-baseline justify-between gap-4 pb-4">
      <h2>{title}</h2>
      {note && <p className="text-right text-[15px] text-muted-foreground">{note}</p>}
    </div>
    {lines.length === 0 ? (
      <div className="bill-rule flex items-center gap-4 pt-5">
        <Dish className="w-16" />
        <p className="text-muted-foreground">{empty}</p>
      </div>
    ) : (
      <>
        <ul className={`bill-rule py-4 ${pictures ? "space-y-3" : "space-y-2"}`}>
          {lines.map((line) => (
            <li key={line.id} className={fresh ? "bill-line" : ""}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {pictures ? (
                  <Dish name={line.name} className={onChange ? "w-14 max-sm:hidden" : "w-10"} />
                ) : (
                  <span className="min-w-5 shrink-0 text-muted-foreground">{line.quantity}</span>
                )}
                <span className="min-w-0 flex-[1_1_6rem] break-words">
                  {line.name}
                  {onChange && (
                    <span className="block text-[15px] leading-tight text-muted-foreground">{money(line.price)} each</span>
                  )}
                  {pictures && !onChange && line.quantity > 1 && (
                    <span className="whitespace-nowrap text-muted-foreground"> x {line.quantity}</span>
                  )}
                </span>
                {onChange && (
                  <Stepper
                    name={line.name}
                    quantity={line.quantity}
                    available={line.food.quantity_available}
                    onChange={(by) => onChange(line.food, by)}
                  />
                )}
                <span className={`ml-auto text-right ${onChange ? "min-w-16" : ""}`}>{money(line.price * line.quantity)}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="bill-rule flex flex-wrap items-baseline justify-between gap-x-4 pt-4 text-[22px] font-medium">
          <span>Total</span>
          <span className="ml-auto">{money(total(lines))}</span>
        </p>
      </>
    )}
    {children}
  </section>
);

export default Bill;
