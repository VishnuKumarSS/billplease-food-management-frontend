import { cn } from "@/lib/utils";

import { Input } from "./ui/input";
import { Label } from "./ui/label";

/** A label with its input. Pass `as` for something other than a text input. */
const Field = ({ id, label, as: Control = Input, className, ...props }) => (
  <div className={className}>
    <Label htmlFor={id} className="mb-2 block">
      {label}
    </Label>
    <Control id={id} name={id} required {...props} />
  </div>
);

/** Something went wrong. */
export const Problem = ({ children, className }) =>
  children ? (
    <p role="alert" className={cn("rounded-lg border-[1.5px] border-destructive bg-background px-4 py-2.5 text-destructive", className)}>
      {children}
    </p>
  ) : null;

export default Field;
