/* =====================================================================
   SITE DATA — edit this file to change products, prices and blog posts.
   Everything else on the site reads from here.

   Products
   --------
   id        URL slug (product.html?id=<id>). Lowercase, dashes, unique.
   name      Display name
   price     Number in dollars
   category  One of the CATEGORIES keys below
   image     Optional path to a photo in assets/img/. If omitted, a
             drawn macaron in `colors` is shown instead.
   colors    [shell, filling] hex colors for the drawn macaron
   badge     Optional small label ("New", "Seasonal", "Sold Out")
   soldOut   true disables "Add to Cart"
   options   Optional { label, choices[] } dropdown (flavor, size…)
   summary   One line shown on cards
   description  Paragraph(s) for the product page
   details   Optional bullet list for the "Details" panel

   NOTE: products and prices below are PLACEHOLDERS — replace them with
   the real ones from Squarespace (Products & Services).
   ===================================================================== */

window.SITE = {
  name: "The Food (Kim)ist",
  tagline: "French Macaron Bakery",
  email: "hello@thefoodkimist.com",          // placeholder
  instagram: "https://www.instagram.com/",   // replace with real profile
  facebook: "https://www.facebook.com/",     // replace with real page
  pickup: "Local pickup and delivery in the Atlanta area.", // placeholder
};

window.CATEGORIES = {
  boxes: "Macaron Boxes",
  gifts: "Gifts",
  events: "Events & Custom",
};

window.FLAVORS = [
  "Vanilla Bean", "Salted Caramel", "Pistachio", "Raspberry",
  "Lemon", "Dark Chocolate", "Lavender Honey", "Earl Grey",
  "Coffee", "Strawberry Shortcake",
];

window.PRODUCTS = [
  {
    id: "assorted-box-6",
    name: "Assorted Box of 6",
    price: 15,
    category: "boxes",
    colors: ["#f4c2c2", "#fff3e6"],
    summary: "A sampler of six house flavors.",
    description: "Six hand-piped French macarons in a mix of our current house flavors. A perfect introduction or a little treat for yourself.",
    details: ["6 macarons, assorted flavors", "Best within 3 days; keep refrigerated", "Bring to room temp 15–20 min before eating", "Contains almonds, eggs, dairy"],
  },
  {
    id: "assorted-box-12",
    name: "Assorted Box of 12",
    price: 28,
    category: "boxes",
    image: "assets/img/gift-box.jpg",
    badge: "Best Seller",
    summary: "Our signature black box, tied with ribbon.",
    description: "A dozen macarons in our signature black gift box, tied with a Macarons by The Food (Kim)ist ribbon. Assorted house flavors.",
    details: ["12 macarons, assorted flavors", "Signature ribbon-tied box", "Best within 3 days; keep refrigerated", "Contains almonds, eggs, dairy"],
  },
  {
    id: "build-your-own-12",
    name: "Build Your Own Dozen",
    price: 30,
    category: "boxes",
    colors: ["#b9e4c9", "#f7f1d7"],
    options: { label: "Flavor (choose 2 per dozen)", choices: null }, // null = use FLAVORS list
    summary: "Pick the flavors you love.",
    description: "Choose your favorites from the current flavor menu. Twelve macarons, six each of two flavors.",
    details: ["12 macarons, 2 flavors of your choice", "Add flavor notes at checkout", "Contains almonds, eggs, dairy"],
  },
  {
    id: "flavor-of-the-month",
    name: "Flavor of the Month",
    price: 16,
    category: "boxes",
    colors: ["#e9a86b", "#7a4a2a"],
    badge: "Seasonal",
    summary: "Limited run — this month: Pumpkin Spice Latte.",
    description: "Six macarons in our limited monthly flavor. This month: pumpkin spice shells with an espresso buttercream. When it's gone, it's gone.",
    details: ["6 macarons, single flavor", "Limited quantities each month", "Contains almonds, eggs, dairy"],
  },
  {
    id: "gift-box-24",
    name: "Grand Gift Box of 24",
    price: 54,
    category: "gifts",
    colors: ["#2b2b2b", "#d9c7a3"],
    options: { label: "Gift message card", choices: ["No card", "Happy Birthday", "Thank You", "Congratulations", "Thinking of You"] },
    summary: "Two dozen, gift-wrapped and ready to give.",
    description: "Twenty-four assorted macarons, gift-wrapped with a ribbon and an optional message card. Great for clients, teachers, and holidays.",
    details: ["24 macarons, assorted flavors", "Optional printed message card", "Contains almonds, eggs, dairy"],
  },
  {
    id: "gift-card",
    name: "Gift Card",
    price: 25,
    category: "gifts",
    colors: ["#a3dcae", "#ffffff"],
    options: { label: "Amount", choices: ["$25", "$50", "$75", "$100"] },
    summary: "Let them choose their own flavors.",
    description: "A digital gift card delivered by email, redeemable on any order.",
    details: ["Delivered by email", "Never expires"],
  },
  {
    id: "macaron-tower",
    name: "Macaron Tower",
    price: 175,
    category: "events",
    image: "assets/img/macaron-tower.jpg",
    options: { label: "Size", choices: ["Small — 60 macarons", "Medium — 100 macarons", "Large — 150 macarons"] },
    summary: "A showpiece for weddings, showers, and parties.",
    description: "A tiered macaron display built in your color palette and flavors, finished with fresh flowers. Price shown is a starting point; final quote depends on size and design.",
    details: ["Custom colors and flavors", "Delivery and setup available", "Please order at least 2 weeks ahead"],
  },
  {
    id: "party-favors",
    name: "Party Favors (set of 10)",
    price: 45,
    category: "events",
    colors: ["#cbb7e8", "#fdf6ff"],
    summary: "Two macarons per clear favor box, ribboned.",
    description: "Ten favor boxes, each holding two macarons, tied with ribbon in your event colors.",
    details: ["10 boxes × 2 macarons", "Custom ribbon color", "Order at least 1 week ahead"],
  },
  {
    id: "custom-order",
    name: "Custom Order",
    price: 0,
    category: "events",
    colors: ["#9fd8ef", "#ffffff"],
    summary: "Logos, monograms, custom colors — let's talk.",
    description: "Corporate events, branded macarons, custom shapes or colors. Add this to your cart to start a request and we'll follow up with a quote.",
    details: ["Quote provided after consultation", "Printed logos and monograms available"],
  },
];

/* Blog posts — newest first. `body` is an array of paragraphs. */
window.POSTS = [
  {
    slug: "why-macarons-are-so-fussy",
    title: "Why Macarons Are So Fussy",
    date: "2026-09-15",
    image: "assets/img/macaron-tower.jpg",
    excerpt: "Humidity, oven hot spots, and the dreaded hollow shell — a look at the chemistry behind the cookie.",
    body: [
      "Placeholder post — replace with your own writing.",
      "Macarons are mostly egg whites, sugar, and almond flour, which sounds simple until you notice how much each step depends on the others. A meringue that's slightly under-whipped spreads; one that's over-whipped cracks.",
      "Humidity is the quiet troublemaker. Shells need to rest until they form a skin, and on a muggy day that can take twice as long.",
    ],
  },
  {
    slug: "fall-flavor-lineup",
    title: "The Fall Flavor Lineup",
    date: "2026-09-01",
    colors: ["#e9a86b", "#7a4a2a"],
    excerpt: "Pumpkin spice, maple pecan, and apple cider caramel are back for the season.",
    body: [
      "Placeholder post — replace with your own writing.",
      "Fall is our favorite season to bake. This year's lineup leans warm and spiced, with a few new experiments along the way.",
    ],
  },
  {
    slug: "how-to-store-macarons",
    title: "How to Store Your Macarons",
    date: "2026-08-10",
    colors: ["#b9e4c9", "#f7f1d7"],
    excerpt: "Fridge or counter? Can you freeze them? Everything you need to know.",
    body: [
      "Placeholder post — replace with your own writing.",
      "Keep macarons in an airtight container in the fridge and they'll be at their best for about three days. Let them sit at room temperature for 15–20 minutes before serving.",
      "They also freeze well for up to a month — thaw them in the fridge, still in their container, so condensation doesn't make the shells sticky.",
    ],
  },
];

window.ABOUT = {
  heading: "Hi, I'm Kim.",
  image: "assets/img/macaron-tower.jpg",
  body: [
    "Placeholder bio — replace with your own story.",
    "The Food (Kim)ist started with one stubborn batch of macarons and a lot of curiosity about why they kept cracking. A few hundred trays later, it's a small-batch French macaron bakery.",
    "Every macaron is made by hand in small batches with almond flour, real butter, and fillings made from scratch.",
  ],
};
