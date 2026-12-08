// Spice Garden menu data. Edit this file to change dishes, prices, photos and deals.
// Prices are in Pakistani Rupees (Rs).
// "image" is a photo URL shown at the top of each card. If it fails to load,
// the coloured icon placeholder is shown instead.
window.MENU_ITEMS = [
  // ---------- Starters ----------
  {
    id: "s1",
    name: "Smoked Chicken Tikka",
    category: "starters",
    price: 980,
    desc: "Charcoal-smoked chicken marinated overnight in yogurt, ginger and our house tikka blend.",
    spicy: true,
    veg: false,
    color: "",
    icon: "fa-drumstick-bite",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "s2",
    name: "Garden Chaat Platter",
    category: "starters",
    price: 620,
    desc: "Crisp papri, tamarind chutney, mint yogurt and fresh pomegranate on a bed of chickpeas.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-seedling",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "s3",
    name: "Crispy Paneer Pakora",
    category: "starters",
    price: 740,
    desc: "Golden gram-flour fritters with cottage cheese, carom seeds and roasted cumin dip.",
    spicy: false,
    veg: true,
    color: "gold",
    icon: "fa-cheese",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "s4",
    name: "Chicken Malai Tikka",
    category: "starters",
    price: 1050,
    desc: "Juicy chicken cubes marinated in cream, cheese and white pepper, grilled in the tandoor.",
    spicy: false,
    veg: false,
    color: "",
    icon: "fa-drumstick-bite",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "s5",
    name: "Dahi Ke Kebab",
    category: "starters",
    price: 690,
    desc: "Hung-yogurt kebabs with green chili, mint and a hint of roasted cumin, shallow fried.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-circle",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "s6",
    name: "Mutton Seekh Kebab",
    category: "starters",
    price: 1190,
    desc: "Minced mutton skewers with onions, fresh herbs and whole spices, char-grilled to perfection.",
    spicy: true,
    veg: false,
    color: "plum",
    icon: "fa-fire-burner",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "s7",
    name: "Vegetable Samosa Duo",
    category: "starters",
    price: 350,
    desc: "Two crisp samosas stuffed with spiced potato and green peas, served with tamarind chutney.",
    spicy: false,
    veg: true,
    color: "gold",
    icon: "fa-cookie-bite",
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "s8",
    name: "Crispy Fish Fingers",
    category: "starters",
    price: 1090,
    desc: "Tender fish strips in a crunchy herb crust, served with garlic mayo and lemon wedges.",
    spicy: false,
    veg: false,
    color: "herb",
    icon: "fa-fish",
    image: "https://images.unsplash.com/photo-1580959375944-abd7e991f971?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "s9",
    name: "Hara Bhara Cutlets",
    category: "starters",
    price: 580,
    desc: "Spinach, peas and potato cutlets with a crisp outside and soft centre, served with mint chutney.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-leaf",
    image: "https://images.unsplash.com/photo-1599020792689-9bcd5d8df7b8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "s10",
    name: "Chilli Garlic Mushrooms",
    category: "starters",
    price: 720,
    desc: "Button mushrooms tossed in a sizzling garlic, soy and red chilli glaze with spring onions.",
    spicy: true,
    veg: true,
    color: "plum",
    icon: "fa-seedling",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
  },

  // ---------- Mains ----------
  {
    id: "m1",
    name: "Slow-Cooked Mutton Karahi",
    category: "mains",
    price: 2450,
    desc: "Tender mutton simmered in tomato, green chili and fresh ginger, finished with coriander.",
    spicy: true,
    veg: false,
    color: "plum",
    icon: "fa-fire-burner",
    image: "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m2",
    name: "Butter Chicken Royale",
    category: "mains",
    price: 1490,
    desc: "Creamy tomato and cashew gravy with tandoori chicken and a touch of kasuri methi.",
    spicy: false,
    veg: false,
    color: "",
    icon: "fa-bowl-food",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m3",
    name: "Dal Makhani Garden Style",
    category: "mains",
    price: 980,
    desc: "Black lentils slow-simmered overnight with butter, cream and smoked garlic.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-bowl-rice",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m4",
    name: "Palak Paneer Harvest",
    category: "mains",
    price: 1080,
    desc: "Fresh spinach puree with soft paneer cubes, mild spices and a swirl of cream.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-leaf",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m5",
    name: "Chicken Handi",
    category: "mains",
    price: 1390,
    desc: "Bone-in chicken cooked in a clay pot with tomato, onion, yogurt and whole spices.",
    spicy: true,
    veg: false,
    color: "plum",
    icon: "fa-fire-burner",
    image: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m6",
    name: "Chana Masala Punjabi",
    category: "mains",
    price: 760,
    desc: "Chickpeas cooked with onion, tomato and our house chana masala, topped with julienned ginger.",
    spicy: false,
    veg: true,
    color: "gold",
    icon: "fa-bowl-rice",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m7",
    name: "Beef Nihari",
    category: "mains",
    price: 1750,
    desc: "Slow-cooked beef shank in a rich spiced gravy, finished with ginger, lemon and fresh coriander.",
    spicy: true,
    veg: false,
    color: "plum",
    icon: "fa-bowl-food",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m8",
    name: "Kadhai Paneer",
    category: "mains",
    price: 1120,
    desc: "Paneer, capsicum and onion tossed in a freshly ground kadhai masala with crushed coriander seeds.",
    spicy: true,
    veg: true,
    color: "gold",
    icon: "fa-cheese",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m9",
    name: "Fish Masala",
    category: "mains",
    price: 1620,
    desc: "Fish fillets in a tangy tomato and onion masala with curry leaves and mustard seeds.",
    spicy: false,
    veg: false,
    color: "herb",
    icon: "fa-fish",
    image: "https://images.unsplash.com/photo-1580959375944-abd7e991f971?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "m10",
    name: "Aloo Gobi Dhaba Style",
    category: "mains",
    price: 740,
    desc: "Potato and cauliflower slow-cooked with ginger, tomato and dry mango powder.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-seedling",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80"
  },

  // ---------- Biryani ----------
  {
    id: "bi1",
    name: "Chicken Biryani Classic",
    category: "biryani",
    price: 1250,
    desc: "Fragrant basmati layered with spiced chicken, saffron and fried onions, dum cooked in a sealed pot.",
    spicy: true,
    veg: false,
    color: "gold",
    icon: "fa-bowl-rice",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bi2",
    name: "Mutton Biryani Royal",
    category: "biryani",
    price: 1790,
    desc: "Long-grain rice and tender mutton pieces, slow-cooked with rose water, mint and whole spices.",
    spicy: true,
    veg: false,
    color: "plum",
    icon: "fa-bowl-rice",
    image: "https://images.unsplash.com/photo-1642821373181-696ec4ef5e56?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bi3",
    name: "Vegetable Biryani",
    category: "biryani",
    price: 920,
    desc: "Seasonal vegetables and basmati rice dum cooked with saffron, cashews and crispy onions.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-bowl-rice",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bi4",
    name: "Egg Biryani",
    category: "biryani",
    price: 980,
    desc: "Boiled eggs nestled in spiced basmati with tomato, green chili and fresh mint.",
    spicy: true,
    veg: false,
    color: "gold",
    icon: "fa-egg",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
  },

  // ---------- BBQ ----------
  {
    id: "bq1",
    name: "Chicken Tikka Platter",
    category: "bbq",
    price: 1350,
    desc: "Smoky chicken tikka pieces with mint chutney, sliced onion and lemon, grilled over live coals.",
    spicy: true,
    veg: false,
    color: "",
    icon: "fa-fire",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bq2",
    name: "Mutton Chapli Kebab",
    category: "bbq",
    price: 1450,
    desc: "Flattened minced mutton patties with pomegranate seeds, fresh herbs and crushed spices.",
    spicy: true,
    veg: false,
    color: "plum",
    icon: "fa-fire",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bq3",
    name: "Tandoori Prawns",
    category: "bbq",
    price: 1890,
    desc: "Jumbo prawns marinated in yogurt, lemon and ajwain, charred in the clay oven.",
    spicy: false,
    veg: false,
    color: "herb",
    icon: "fa-fish",
    image: "https://images.unsplash.com/photo-1565680018434-b583d3d3a6a7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bq4",
    name: "Paneer Tikka Sizzler",
    category: "bbq",
    price: 1080,
    desc: "Smoky paneer, capsicum and onion on a hot plate with a tangy tikka glaze.",
    spicy: true,
    veg: true,
    color: "gold",
    icon: "fa-cheese",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80"
  },

  // ---------- Breads ----------
  {
    id: "b1",
    name: "Tandoori Garlic Naan",
    category: "breads",
    price: 260,
    desc: "Clay-oven naan brushed with garlic butter and chopped coriander.",
    spicy: false,
    veg: true,
    color: "gold",
    icon: "fa-bread-slice",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "b2",
    name: "Stuffed Kulcha Trio",
    category: "breads",
    price: 480,
    desc: "Three kulchas filled with spiced potato, paneer and mint, served warm.",
    spicy: false,
    veg: true,
    color: "",
    icon: "fa-circle",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "b3",
    name: "Butter Roti Basket",
    category: "breads",
    price: 180,
    desc: "Soft whole-wheat rotis brushed with fresh butter, served hot from the tandoor.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-bread-slice",
    image: "https://images.unsplash.com/photo-1574653853027-5d1c64d1f2f5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "b4",
    name: "Keema Naan",
    category: "breads",
    price: 520,
    desc: "Leavened naan stuffed with spiced minced mutton and baked in the tandoor.",
    spicy: true,
    veg: false,
    color: "plum",
    icon: "fa-bread-slice",
    image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "b5",
    name: "Cheese Paratha",
    category: "breads",
    price: 420,
    desc: "Flaky layered paratha stuffed with melted mozzarella and a hint of green chili.",
    spicy: false,
    veg: true,
    color: "gold",
    icon: "fa-bread-slice",
    image: "https://images.unsplash.com/photo-1574653853027-5d1c64d1f2f5?auto=format&fit=crop&w=800&q=80"
  },

  // ---------- Rice ----------
  {
    id: "r1",
    name: "Steamed Basmati Rice",
    category: "rice",
    price: 320,
    desc: "Long-grain basmati steamed to fluffy perfection with a touch of ghee.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-bowl-rice",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "r2",
    name: "Zafrani Pulao",
    category: "rice",
    price: 520,
    desc: "Basmati rice cooked with saffron, cinnamon, cardamom and toasted almonds.",
    spicy: false,
    veg: true,
    color: "gold",
    icon: "fa-bowl-rice",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "r3",
    name: "Jeera Rice",
    category: "rice",
    price: 380,
    desc: "Basmati tempered with cumin seeds and ghee, light and aromatic.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-bowl-rice",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80"
  },

  // ---------- Drinks ----------
  {
    id: "dr1",
    name: "Mint Margarita Mocktail",
    category: "drinks",
    price: 390,
    desc: "Fresh mint, lime and soda shaken over crushed ice with a touch of sugar syrup.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-martini-glass-citrus",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "dr2",
    name: "Mango Lassi",
    category: "drinks",
    price: 350,
    desc: "Thick chilled yogurt blended with ripe Sindhi mango and a pinch of cardamom.",
    spicy: false,
    veg: true,
    color: "gold",
    icon: "fa-glass-water",
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "dr3",
    name: "Kashmiri Chai",
    category: "drinks",
    price: 260,
    desc: "Pink Kashmiri tea brewed slowly with milk, cardamom and crushed pistachios.",
    spicy: false,
    veg: true,
    color: "plum",
    icon: "fa-mug-hot",
    image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "dr4",
    name: "Fresh Lime Soda",
    category: "drinks",
    price: 280,
    desc: "Sparkling soda with fresh lime juice, served sweet or salted.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-lemon",
    image: "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "dr5",
    name: "Masala Chaas",
    category: "drinks",
    price: 220,
    desc: "Chilled spiced buttermilk with roasted cumin, black salt and fresh coriander.",
    spicy: true,
    veg: true,
    color: "gold",
    icon: "fa-glass-water",
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=800&q=80"
  },

  // ---------- Desserts ----------
  {
    id: "d1",
    name: "Saffron Kheer",
    category: "desserts",
    price: 450,
    desc: "Slow-cooked rice pudding infused with saffron, cardamom and crushed pistachios.",
    spicy: false,
    veg: true,
    color: "gold",
    icon: "fa-mug-hot",
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "d2",
    name: "Gulab Jamun Cheesecake",
    category: "desserts",
    price: 640,
    desc: "Baked cheesecake crowned with warm rose-syrup gulab jamun and crushed nuts.",
    spicy: false,
    veg: true,
    color: "plum",
    icon: "fa-cake-candles",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "d3",
    name: "Chocolate Lassi Shake",
    category: "desserts",
    price: 390,
    desc: "Thick chilled yogurt blended with dark chocolate and a pinch of cardamom.",
    spicy: false,
    veg: true,
    color: "",
    icon: "fa-glass-water",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "d4",
    name: "Gajar Ka Halwa",
    category: "desserts",
    price: 420,
    desc: "Grated carrots simmered in milk and ghee with cardamom, topped with roasted almonds.",
    spicy: false,
    veg: true,
    color: "gold",
    icon: "fa-bowl-food",
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "d5",
    name: "Kulfi Falooda",
    category: "desserts",
    price: 490,
    desc: "Traditional pistachio kulfi served with vermicelli, rose syrup and sweet basil seeds.",
    spicy: false,
    veg: true,
    color: "herb",
    icon: "fa-ice-cream",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "d6",
    name: "Brownie Sizzler",
    category: "desserts",
    price: 550,
    desc: "Warm walnut brownie with vanilla ice cream and a drizzle of dark chocolate sauce.",
    spicy: false,
    veg: true,
    color: "plum",
    icon: "fa-cake-candles",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"
  }
];

// Deals: combo offers shown in the "Today's Deals" section.
// oldPrice = regular total, price = deal price, items = item ids included.
window.DEALS = [
  {
    id: "deal1",
    name: "Family Feast",
    tagline: "Feeds 4 people",
    desc: "2 Mutton Biryani, 1 Chicken Karahi, 4 Garlic Naans, 1 Saffron Kheer.",
    items: ["bi2", "m5", "b1", "d1"],
    oldPrice: 6140,
    price: 4990,
    badge: "Best Value",
    color: "plum",
    icon: "fa-users",
    image: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "deal2",
    name: "Date Night Duo",
    tagline: "Perfect for two",
    desc: "Butter Chicken Royale, Dal Makhani, 2 Naans and 2 Mango Lassis.",
    items: ["m2", "m3", "b1", "dr2"],
    oldPrice: 2320,
    price: 1890,
    badge: "Popular",
    color: "gold",
    icon: "fa-heart",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "deal3",
    name: "Lunch Express",
    tagline: "Quick and filling",
    desc: "Chicken Biryani Classic with Mango Lassi and a Fresh Lime Soda.",
    items: ["bi1", "dr2", "dr4"],
    oldPrice: 1880,
    price: 1490,
    badge: "Lunch Special",
    color: "herb",
    icon: "fa-bowl-rice",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "deal4",
    name: "BBQ Lovers Platter",
    tagline: "Smoky and sizzling",
    desc: "Chicken Tikka Platter, Mutton Chapli Kebab, Stuffed Kulcha Trio and Mint Margarita.",
    items: ["bq1", "bq2", "b2", "dr1"],
    oldPrice: 3660,
    price: 2990,
    badge: "Chef's Pick",
    color: "",
    icon: "fa-fire",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "deal5",
    name: "Veggie Delight",
    tagline: "All vegetarian",
    desc: "Palak Paneer, Dal Makhani, Vegetable Biryani, 2 Naans and a Saffron Kheer.",
    items: ["m4", "m3", "bi3", "b1", "d1"],
    oldPrice: 3300,
    price: 2690,
    badge: "Veg Favourite",
    color: "herb",
    icon: "fa-leaf",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "deal6",
    name: "Dessert Lover",
    tagline: "Sweet ending",
    desc: "Gulab Jamun Cheesecake, Kulfi Falooda and Kashmiri Chai.",
    items: ["d2", "d5", "dr3"],
    oldPrice: 1400,
    price: 1090,
    badge: "Sweet Deal",
    color: "plum",
    icon: "fa-cake-candles",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80"
  }
];