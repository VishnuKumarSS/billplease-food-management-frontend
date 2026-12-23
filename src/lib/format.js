/** 60 and "60.00" become ₹60, 45.5 becomes ₹45.50. */
export const money = (value) => {
  const amount = Number(value);
  const digits = Number.isInteger(amount) ? 0 : 2;
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
};

export const when = (date) =>
  new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });

/** Cart and order lines come in two shapes; the bill needs one. */
export const cartLines = (items) =>
  items.map(({ food_item, quantity }) => ({
    id: food_item.id,
    name: food_item.name,
    price: food_item.price,
    quantity,
    food: food_item,
  }));

export const orderLines = (order) =>
  order.items_list.map(({ id, food_name, price, quantity }) => ({
    id,
    name: food_name,
    price,
    quantity,
  }));

export const total = (lines) =>
  lines.reduce((sum, { price, quantity }) => sum + price * quantity, 0);
