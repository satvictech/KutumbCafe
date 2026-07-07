// Central content for The Kutumb Cafe site.
// Images are pulled from Unsplash's stable CDN (free to use).

const u = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export type MenuItem = {
  name: string;
  desc: string;
  price: string;
  tag?: string;
  image: string;
};

export const menu: MenuItem[] = [
  {
    name: "Kutumb Signature Latte",
    desc: "Slow-pulled espresso, steamed milk & a hint of jaggery caramel.",
    price: "₹180",
    tag: "Bestseller",
    image: u("1509042239860-f550ce710b93"),
  },
  {
    name: "Tandoori Paneer Tikka",
    desc: "Smoky char-grilled cottage cheese with mint chutney.",
    price: "₹240",
    tag: "Chef's Pick",
    image: u("1585937421612-70a008356fbe"),
  },
  {
    name: "Loaded Cheese Burger",
    desc: "Double patty, melted cheddar, house sauce & crisp fries.",
    price: "₹260",
    image: u("1568901346375-23c9450c58cd"),
  },
  {
    name: "Wood-Fired Margherita",
    desc: "San-marzano tomato, fresh basil & buffalo mozzarella.",
    price: "₹320",
    tag: "Veg",
    image: u("1513104890138-7c749659a591"),
  },
  {
    name: "Creamy Alfredo Pasta",
    desc: "Penne tossed in a rich parmesan & garlic cream sauce.",
    price: "₹280",
    image: u("1621996346565-e3dbc646d9a9"),
  },
  {
    name: "Molten Chocolate Cake",
    desc: "Warm gooey centre, vanilla bean scoop on the side.",
    price: "₹190",
    tag: "Sweet",
    image: u("1578985545062-69928b1d9587"),
  },
];

export const gallery: string[] = [
  u("1554118811-1e0d58224f24", 700),
  u("1517248135467-4c7edcad34c4", 700),
  u("1559339352-11d035aa65de", 700),
  u("1495474472287-4d71bcdd2085", 700),
  u("1528735602780-2552fd46c7af", 700),
  u("1544787219-7f47ccb76574", 700),
];

export type Review = {
  name: string;
  role: string;
  quote: string;
  stars: number;
};

export const reviews: Review[] = [
  {
    name: "Aarti Sharma",
    role: "Regular · Nangloi",
    quote:
      "Feels exactly like the name says — kutumb, family. The coffee is the best in the area and the staff remembers your order!",
    stars: 5,
  },
  {
    name: "Rohit Verma",
    role: "Food blogger",
    quote:
      "Cosy interiors, quick service and honestly great value. The paneer tikka and molten cake are unmissable.",
    stars: 5,
  },
  {
    name: "Simran Kaur",
    role: "Weekend visitor",
    quote:
      "My go-to spot for catch-ups. Warm lighting, good music and food that never disappoints. Highly recommend.",
    stars: 5,
  },
];

export const highlights = [
  { value: "4.8★", label: "Google rating" },
  { value: "12k+", label: "Happy guests" },
  { value: "60+", label: "Menu items" },
  { value: "Since '19", label: "Serving Nangloi" },
];
