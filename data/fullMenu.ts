export interface MenuItem {
  name: string;
  price: number;
}

export interface MenuCategory {
  id: number;
  category: string;
  items: MenuItem[];
}

export const fullMenu: MenuCategory[] = [
  {
    id: 1,
    category: "CHAATS",
    items: [
      { name: "SEV PURI", price: 40 },
      { name: "CHOLA PAPDI CHAAT", price: 40 },
      { name: "CHOLA SAMOSA", price: 50 },
      { name: "CHOLA KACHORI", price: 50 },
      { name: "DAHI PURI / PAPDI", price: 50 },
      { name: "DAHI SAMOSA", price: 50 },
      { name: "BHEL PURI", price: 40 },
      { name: "RAGDA PURI", price: 55 },
    ],
  },
  {
    id: 2,
    category: "SNACKS / FAST FOOD",
    items: [
      { name: "SAMOSA (2 PCS)", price: 30 },
      { name: "KACHORI (2 PCS)", price: 30 },
      { name: "ALOO TIKKI", price: 40 },
      { name: "BREAD PAKORA", price: 50 },
      { name: "ONION BHAJI", price: 45 },
      { name: "PANEER PAKORA", price: 70 },
      { name: "VEG CUTLET", price: 55 },
      { name: "CORN CHEESE BALL (6 PCS)", price: 80 },
    ],
  },
  {
    id: 3,
    category: "SANDWICHES",
    items: [
      { name: "PLAIN GRILLED SANDWICH", price: 60 },
      { name: "CHEESE GRILLED SANDWICH", price: 80 },
      { name: "VEG CLUB SANDWICH", price: 100 },
      { name: "PANEER TIKKA SANDWICH", price: 110 },
      { name: "BOMBAY MASALA TOAST", price: 70 },
      { name: "CORN & CHEESE TOAST", price: 90 },
      { name: "MUSHROOM SANDWICH", price: 100 },
    ],
  },
  {
    id: 4,
    category: "SOUTH INDIAN",
    items: [
      { name: "PLAIN DOSA", price: 70 },
      { name: "MASALA DOSA", price: 90 },
      { name: "RAVA DOSA", price: 85 },
      { name: "UTTAPAM", price: 80 },
      { name: "IDLI (2 PCS) + SAMBHAR", price: 60 },
      { name: "MEDU VADA (2 PCS)", price: 60 },
      { name: "MYSORE MASALA DOSA", price: 100 },
      { name: "ONION UTHAPPAM", price: 90 },
    ],
  },
  {
    id: 5,
    category: "PAV BHAJI",
    items: [
      { name: "PAV BHAJI", price: 90 },
      { name: "CHEESE PAV BHAJI", price: 110 },
      { name: "JAIN PAV BHAJI", price: 90 },
      { name: "BUTTER PAV BHAJI", price: 100 },
      { name: "MUSHROOM PAV BHAJI", price: 120 },
      { name: "KHADA PURI BHAJI", price: 95 },
    ],
  },
  {
    id: 6,
    category: "PIZZAS",
    items: [
      { name: "MARGHERITA (SMALL)", price: 140 },
      { name: "MARGHERITA (LARGE)", price: 240 },
      { name: "CHEESE BURST (SMALL)", price: 180 },
      { name: "CHEESE BURST (LARGE)", price: 299 },
      { name: "PANEER TIKKA (SMALL)", price: 190 },
      { name: "PANEER TIKKA (LARGE)", price: 320 },
      { name: "FARM HOUSE (SMALL)", price: 200 },
      { name: "FARM HOUSE (LARGE)", price: 340 },
    ],
  },
  {
    id: 7,
    category: "SHAKES",
    items: [
      { name: "CHOCOLATE SHAKE", price: 100 },
      { name: "VANILLA SHAKE", price: 90 },
      { name: "STRAWBERRY SHAKE", price: 100 },
      { name: "MANGO SHAKE", price: 110 },
      { name: "OREO SHAKE", price: 120 },
      { name: "KITKAT SHAKE", price: 130 },
      { name: "BUTTERSCOTCH SHAKE", price: 110 },
    ],
  },
  {
    id: 8,
    category: "DESSERTS",
    items: [
      { name: "GULAB JAMUN (2 PCS)", price: 50 },
      { name: "RASMALAI (2 PCS)", price: 60 },
      { name: "GAJAR HALWA", price: 70 },
      { name: "CHOCO LAVA CAKE", price: 90 },
      { name: "ICE CREAM SUNDAE", price: 110 },
      { name: "BROWNIE WITH ICE CREAM", price: 120 },
      { name: "JALEBI WITH RABRI", price: 80 },
    ],
  },
  {
    id: 9,
    category: "HOT DRINKS",
    items: [
      { name: "MASALA CHAI", price: 25 },
      { name: "GINGER TEA", price: 25 },
      { name: "FILTER COFFEE", price: 35 },
      { name: "CAPPUCCINO", price: 70 },
      { name: "CAFÉ LATTE", price: 75 },
      { name: "HOT CHOCOLATE", price: 80 },
      { name: "TURMERIC LATTE", price: 70 },
      { name: "GREEN TEA", price: 40 },
    ],
  },
  {
    id: 10,
    category: "JUICES",
    items: [
      { name: "FRESH LIME SODA", price: 40 },
      { name: "WATERMELON JUICE", price: 60 },
      { name: "ORANGE JUICE", price: 70 },
      { name: "PINEAPPLE JUICE", price: 70 },
      { name: "MOSAMBI JUICE", price: 65 },
      { name: "MIXED FRUIT JUICE", price: 80 },
      { name: "SUGARCANE JUICE", price: 40 },
      { name: "AAMRAS", price: 90 },
    ],
  },
];
