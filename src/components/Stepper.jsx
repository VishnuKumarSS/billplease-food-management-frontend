import { useRef } from "react";

const half =
  "grid w-9 place-items-center hover:bg-foreground/10 disabled:text-foreground/35 disabled:hover:bg-transparent";

/** "Add" until there is one in the cart, then minus, the quantity and plus. `filled` colours it once something is in. */
const Stepper = ({ name, quantity, available, onChange, disabled = false, filled = false }) => {
  const plus = useRef(null);
  const some = quantity > 0;

  if (available <= 0 && !some) {
    return <span className="text-destructive">Sold out</span>;
  }
  return (
    <span
      className={`flex h-10 shrink-0 rounded-lg border-[1.5px] border-foreground font-medium [&>button:first-child]:rounded-l-md [&>button:last-child]:rounded-r-md ${
        filled && some ? "bg-primary" : "bg-background"
      }`}
    >
      {some && (
        <>
          <button
            type="button"
            className={half}
            aria-label={`One less ${name}`}
            onClick={() => {
              // This button goes away at zero, so keep the keyboard's place.
              if (quantity === 1) plus.current.focus();
              onChange(-1);
            }}
          >
            <Sign />
          </button>
          <span className="grid min-w-8 place-items-center" aria-live="polite">
            {quantity}
          </span>
        </>
      )}
      <button
        ref={plus}
        type="button"
        className={some ? half : "px-5 hover:bg-secondary disabled:text-foreground/35"}
        aria-label={some ? `One more ${name}` : `Add ${name}`}
        disabled={disabled || quantity >= available}
        onClick={() => onChange(1)}
      >
        {some ? <Sign plus /> : "Add"}
      </button>
    </span>
  );
};

const Sign = ({ plus = false }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d={plus ? "M7 1.5v11M1.5 7h11" : "M1.5 7h11"} />
  </svg>
);

export default Stepper;
