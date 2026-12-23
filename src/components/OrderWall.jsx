import { usePaged } from "@hooks/usePaged";

import { orderLines, when } from "@/lib/format";
import Bill from "./Bill";
import { Problem } from "./Field";
import Pages from "./Pages";
import PageTitle from "./PageTitle";

/** Every order as its printed bill. `noteFor` adds a line, such as who ordered. */
const OrderWall = ({ title, path, empty, noteFor }) => {
  const { rows, error, ...paging } = usePaged(path, 5);

  return (
    <main className="flex-1 bg-secondary">
      <PageTitle>{title}</PageTitle>
      <Problem className="mx-5 mt-6 md:mx-8">{error}</Problem>
      {rows?.length === 0 && <p className="px-5 py-6 md:px-8">{empty}</p>}
      <ul className="grid grid-cols-1 items-start gap-6 px-5 pt-7 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
        {rows?.map((order) => (
          <li key={order.id}>
            <Bill
              pictures
              title={`Order ${order.id}`}
              note={[noteFor?.(order), order.created_at && when(order.created_at)].filter(Boolean).join(", ")}
              lines={orderLines(order)}
              empty="Nothing on this order."
            />
          </li>
        ))}
      </ul>
      <Pages {...paging} />
    </main>
  );
};

export default OrderWall;
