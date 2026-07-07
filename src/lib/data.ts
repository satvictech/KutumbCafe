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

/* ---- Featured dishes (shown on the home page) ---- */
export const featured: MenuItem[] = [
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

/* ---- Full menu, grouped by category (Menu page) ---- */
export type MenuCategory = {
  title: string;
  note?: string;
  items: { name: string; desc: string; price: string; veg?: boolean }[];
};

export const menuCategories: MenuCategory[] = [
  {
    title: "Coffee & Beverages",
    note: "Beans roasted fresh, every single week.",
    items: [
      { name: "Kutumb Signature Latte", desc: "Espresso, steamed milk & jaggery caramel", price: "₹180", veg: true },
      { name: "Cappuccino", desc: "Rich double shot with velvet foam", price: "₹150", veg: true },
      { name: "South-Indian Filter Coffee", desc: "Traditional, frothy & strong", price: "₹90", veg: true },
      { name: "Cold Coffee", desc: "Blended with ice cream & chocolate", price: "₹160", veg: true },
      { name: "Hot Chocolate", desc: "Belgian cocoa, marshmallow topping", price: "₹170", veg: true },
      { name: "Masala Chai", desc: "Home-style, brewed with fresh spices", price: "₹70", veg: true },
      { name: "Fresh Lime Soda", desc: "Sweet, salted or mixed", price: "₹90", veg: true },
      { name: "Seasonal Fresh Juice", desc: "Ask for today's fruit", price: "₹130", veg: true },
    ],
  },
  {
    title: "All-Day Breakfast",
    items: [
      { name: "Classic English Breakfast", desc: "Eggs, sausages, beans, toast & hash", price: "₹320" },
      { name: "Stuffed Aloo Paratha (2)", desc: "Served with white butter & curd", price: "₹150", veg: true },
      { name: "Masala Omelette & Toast", desc: "Three-egg, loaded with veggies", price: "₹140" },
      { name: "Fluffy Pancake Stack", desc: "Maple syrup & seasonal berries", price: "₹220", veg: true },
      { name: "Avocado Toast", desc: "Sourdough, poached egg, chilli flakes", price: "₹260" },
      { name: "Poha / Upma", desc: "Light, home-style & comforting", price: "₹110", veg: true },
    ],
  },
  {
    title: "Starters & Snacks",
    items: [
      { name: "Tandoori Paneer Tikka", desc: "Char-grilled with mint chutney", price: "₹240", veg: true },
      { name: "Chicken Malai Tikka", desc: "Creamy, mildly spiced, melt-in-mouth", price: "₹290" },
      { name: "Crispy Corn", desc: "Tossed in butter, herbs & spice", price: "₹180", veg: true },
      { name: "Loaded Nachos", desc: "Cheese, salsa, jalapeños & beans", price: "₹220", veg: true },
      { name: "Peri-Peri Fries", desc: "Hand-cut, dusted with peri spice", price: "₹140", veg: true },
      { name: "Veg Spring Rolls", desc: "Crunchy rolls with schezwan dip", price: "₹160", veg: true },
    ],
  },
  {
    title: "Main Course",
    items: [
      { name: "Paneer Butter Masala", desc: "Silky tomato-cashew gravy", price: "₹280", veg: true },
      { name: "Dal Makhani", desc: "Slow-cooked overnight, buttery finish", price: "₹240", veg: true },
      { name: "Butter Chicken", desc: "The all-time Kutumb favourite", price: "₹340" },
      { name: "Kadhai Veg", desc: "Seasonal veg in a spicy masala", price: "₹260", veg: true },
      { name: "Assorted Bread Basket", desc: "Naan, roti & kulcha", price: "₹120", veg: true },
      { name: "Jeera Rice", desc: "Fragrant basmati with cumin", price: "₹130", veg: true },
    ],
  },
  {
    title: "Pizza, Pasta & Burgers",
    items: [
      { name: "Wood-Fired Margherita", desc: "San-marzano tomato & basil", price: "₹320", veg: true },
      { name: "Farmhouse Veg Pizza", desc: "Loaded with garden vegetables", price: "₹360", veg: true },
      { name: "Chicken Tikka Pizza", desc: "Tandoori chicken & onion", price: "₹420" },
      { name: "Creamy Alfredo Pasta", desc: "Parmesan & garlic cream", price: "₹280", veg: true },
      { name: "Penne Arrabbiata", desc: "Spicy tomato & chilli", price: "₹260", veg: true },
      { name: "Loaded Cheese Burger", desc: "Double patty & crisp fries", price: "₹260" },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "Molten Chocolate Cake", desc: "Warm centre, vanilla scoop", price: "₹190", veg: true },
      { name: "New York Cheesecake", desc: "Classic baked, berry compote", price: "₹220", veg: true },
      { name: "Gulab Jamun & Ice Cream", desc: "Warm-cold indulgence", price: "₹150", veg: true },
      { name: "Brownie Sundae", desc: "Fudgy brownie, nuts & sauce", price: "₹210", veg: true },
      { name: "Tiramisu", desc: "Coffee-soaked layers, cocoa dust", price: "₹240", veg: true },
    ],
  },
];

/* ---- Gallery ---- */
export const gallery: string[] = [
  u("1554118811-1e0d58224f24", 700),
  u("1517248135467-4c7edcad34c4", 700),
  u("1559339352-11d035aa65de", 700),
  u("1495474472287-4d71bcdd2085", 700),
  u("1528735602780-2552fd46c7af", 700),
  u("1544787219-7f47ccb76574", 700),
  u("1600891964092-4316c288032e", 700),
  u("1481833761820-0509d3217039", 700),
  u("1414235077428-338989a2e8c0", 700),
  u("1550547660-d9450f859349", 700),
  u("1504674900247-0877df9cc836", 700),
  u("1447933601403-0c6688de566e", 700),
];

/* ---- Reviews ---- */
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

/* ---- About page content ---- */
export const values = [
  {
    icon: "☕",
    title: "Crafted Fresh",
    text: "Every cup and plate is made to order — never pre-cooked, never rushed.",
  },
  {
    icon: "🤝",
    title: "Family First",
    text: "We treat every guest like our own. That warmth is our whole philosophy.",
  },
  {
    icon: "🌿",
    title: "Honest Ingredients",
    text: "Locally sourced produce, real butter, and absolutely no shortcuts.",
  },
  {
    icon: "💛",
    title: "Fair Prices",
    text: "Great food shouldn't break the bank. Quality that stays affordable.",
  },
];

export const team = [
  {
    name: "Rajeev Malhotra",
    role: "Founder & Head Chef",
    image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Neha Gupta",
    role: "Café Manager",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Arjun Singh",
    role: "Head Barista",
    image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=400&q=80",
  },
];

export const milestones = [
  { year: "2019", text: "The Kutumb Cafe opens its doors on Rohtak Road." },
  { year: "2021", text: "Crossed 5,000 regulars & launched all-day breakfast." },
  { year: "2023", text: "Rated #1 café in Nangloi with a 4.8★ average." },
  { year: "2025", text: "Expanded seating & introduced live weekend music." },
];

export const faqs = [
  {
    q: "Do I need to book a table in advance?",
    a: "Walk-ins are always welcome. For weekend evenings and larger groups, we recommend reserving ahead so we can keep your favourite spot ready.",
  },
  {
    q: "Do you have vegetarian and vegan options?",
    a: "Absolutely. Most of our menu is vegetarian, and our team is happy to customise dishes to keep them vegan wherever possible.",
  },
  {
    q: "Can I host a private party or event here?",
    a: "Yes! We host birthdays, kitty parties and small corporate meets. Reach out via the contact form and we'll craft a package for you.",
  },
  {
    q: "Are you available on food-delivery apps?",
    a: "You'll find us on both Zomato and Swiggy for doorstep delivery across Nangloi and nearby areas.",
  },
];
