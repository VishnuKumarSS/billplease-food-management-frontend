import { money, total } from "@/lib/format";

import Stepper from "./Stepper";

/** A printed bill. Pass `onChange` to let people change the quantities on it. */
const Bill = ({ title, note, lines, onChange, empty, children, hatched = false }) => (
  <section className="bill">
    {hatched && <i className="hatch" aria-hidden="true" />}
    <div className="flex items-baseline justify-between gap-4 pb-4">
      <h2>{title}</h2>
      {note && <p className="text-right text-[15px] text-muted-foreground">{note}</p>}
    </div>
    {lines.length === 0 ? (
      <p className="bill-rule pt-4 text-muted-foreground">{empty}</p>
    ) : (
      <>
        <ul className="bill-rule space-y-2 py-4">
          {lines.map((line) => (
            <li key={line.id} className="flex items-center gap-3">
              {!onChange && <span className="w-5 shrink-0 text-muted-foreground">{line.quantity}</span>}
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
