/** Words to look for in a dish's name, most specific first. */
const KINDS = [
  ["ravaDosa", /rava dosa|onion rava/],
  ["masalaDosa", /masala dosa|masala dosai/],
  ["uthappam", /utt?h?app?am|oothappam|pizza/],
  ["dosa", /dosa/],
  ["idli", /idl[iy]/],
  ["vada", /vada|vadai|bonda|donut|doughnut/],
  ["pongal", /pongal|khichdi/],
  ["lemonRice", /lemon rice|tamarind rice|puliyo/],
  ["biryani", /biryani|biriyani|fried rice|pulao/],
  ["coffee", /coffee|cappuccino|latte|espresso/],
  ["drink", /\b(tea|chai|juice|lassi|soda|shake|milk|water)\b/],
  ["rice", /rice|meals/],
  ["bread", /chapa[t]+i|parott?a|paratha|naan|roti|poori|puri/],
  ["curry", /curry|sambar|kurma|korma|masala|gravy|soup|dal|rasam|gobi|paneer|chicken|mutton/],
];

/** Which drawing in Dish.jsx fits this name. An empty plate when none does. */
export const kindOf = (name = "") =>
  KINDS.find(([, words]) => words.test(name.toLowerCase()))?.[0] ?? "plate";
