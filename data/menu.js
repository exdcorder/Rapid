/* =========================================================
   RAPID: SITE SETTINGS + MENU
   This is the only file you need to edit for prices, items,
   the WhatsApp number and the meal deal.
   Prices are in Rs (whole numbers, no commas).
   ========================================================= */

window.RAPID = {
  settings: {
    // ⚠️ PLACEHOLDER: replace with the real WhatsApp number.
    // Format: country code + number, digits only, no "+" or leading 0.
    // Example: 0300 1234567  ->  "923001234567"
    whatsapp: "920000000000",

    // Shown on the Call button (can be the same as WhatsApp).
    phoneDisplay: "0300 0000000",

    // Opening hours in Pakistan time (24h clock). Closing after midnight is fine.
    open: "12:00",
    close: "03:30",

    address: "West Canal Road, Near Faisal Valley / Qabla Clothing, Faisalabad",
    mapsLink: "https://maps.app.goo.gl/WGo3vnKcWYmTdfmK8",
    instagram: "https://www.instagram.com/rapid.pk_/",
    instagramHandle: "@rapid.pk_",

    // Scrolling marquee strip under the top bar.
    // Add, remove or reword lines freely.
    announcements: [
      "Faisalabad ch entry mil gayi ae, baqi shehran da visa hale pending ae!",
      "Filhal sirf Faisalabad ch, baqi shehran waleyo thora sabar rakho, tuhadi vi sunange!",
      "Filhal sirf Faisalabad waleyan di qismat jaagi ae, baqi Punjab wait kare!",
    ],
    announceSpeed: 70, // scroll speed in pixels per second (higher = faster)
  },

  // Sauce choices offered with every main
  sauces: [
    { id: "garlic",   name: "Garlic",   color: "#F3E6C8" },
    { id: "chipotle", name: "Chipotle", color: "#E8956A" },
    { id: "nuclear",  name: "Nuclear",  color: "#B3171A", hot: true },
  ],

  // Optional extras for mains
  addons: [
    { id: "jalapenos", name: "Jalapeños",   price: 50 },
    { id: "pickles",   name: "Pickles",     price: 50 },
    { id: "corn",      name: "Sweet Corn",  price: 50 },
    { id: "cheese",    name: "Cheese Slice", price: 70 },
    { id: "dip",       name: "Xtra Dip",    price: 80 },
  ],

  // "Make it a meal" upgrade for mains.
  // TODO: update the description once the outlet confirms what's included.
  meal: {
    enabled: true,
    price: 350,
    label: "Make it a meal",
    description: "", // e.g. "Fries + Drink"
  },

  mains: [
    {
      id: "junkie",
      name: "Junkie",
      description: "Crispy thigh, Mighty Bun, lettuce & sauce of your choice",
      image: "assets/img/junkie.webp",
      sizes: [
        { id: "single", name: "Single", price: 700 },
        { id: "double", name: "Double", price: 950 },
      ],
    },
    {
      id: "fillet",
      name: "Fillet",
      description: "Breast fillet, cornmeal bun, lettuce & sauce of your choice",
      image: "assets/img/fillet.webp",
      sizes: [
        { id: "single", name: "Single", price: 620 },
        { id: "double", name: "Double", price: 850 },
      ],
    },
    {
      id: "wrap",
      name: "Wrap",
      description: "Tender, fries, tortilla wrap, lettuce & sauce of your choice",
      image: "assets/img/wrap.webp",
      price: 980,
    },
    {
      id: "funky-fries",
      name: "Funky Fries",
      description: "Crinkle fries, crispy chicken toppings & sauce of your choice",
      image: "assets/img/funky.webp",
      price: 950,
    },
  ],

  // Quick-add items (no builder)
  sides: [
    { id: "fries-original", name: "Fries", note: "Original", price: 250 },
    { id: "fries-salted",   name: "Fries", note: "Salted",   price: 250 },
    { id: "masala-fries",   name: "Masala Fries", price: 250 },
  ],

  drinks: [
    { id: "coke",      name: "Coke",      price: 100 },
    { id: "sprite",    name: "Sprite",    price: 100 },
    { id: "diet-coke", name: "Diet Coke", price: 150 },
  ],

  dips: [
    { id: "dip-garlic",   name: "Garlic Dip",   price: 80 },
    { id: "dip-chipotle", name: "Chipotle Dip", price: 80 },
    { id: "dip-nuclear",  name: "Nuclear Dip",  price: 80 },
  ],
};
