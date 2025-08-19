export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isBestSeller: boolean;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

// Dummy Products Data
export const products: Product[] = [
  {
    id: "1",
    name: "Whey Protein Isolate",
    description: "High-quality whey protein isolate for muscle building and recovery. 25g protein per serving.",
    price: 49.99,
    category: "Protein",
    image: "/images/whey-protein.jpg",
    isBestSeller: true,
    inStock: true,
  },
  {
    id: "2",
    name: "Creatine Monohydrate",
    description: "Pure creatine monohydrate powder for strength and power gains. 5g per serving.",
    price: 24.99,
    category: "Performance",
    image: "/images/creatine.jpg",
    isBestSeller: true,
    inStock: true,
  },
  {
    id: "3",
    name: "Omega-3 Fish Oil",
    description: "Premium fish oil supplement with 1000mg EPA and DHA for heart and brain health.",
    price: 34.99,
    category: "Vitamins",
    image: "/images/fish-oil.jpg",
    isBestSeller: false,
    inStock: true,
  },
  {
    id: "4",
    name: "Vitamin D3",
    description: "High-potency vitamin D3 supplement for bone health and immune support. 5000 IU per capsule.",
    price: 19.99,
    category: "Vitamins",
    image: "/images/vitamin-d.jpg",
    isBestSeller: true,
    inStock: true,
  },
  {
    id: "5",
    name: "BCAA Powder",
    description: "Branched-chain amino acids for muscle recovery and endurance. 5.5g BCAAs per serving.",
    price: 39.99,
    category: "Amino Acids",
    image: "/images/bcaa.jpg",
    isBestSeller: false,
    inStock: true,
  },
  {
    id: "6",
    name: "Pre-Workout Formula",
    description: "Advanced pre-workout formula with caffeine, beta-alanine, and nitric oxide boosters.",
    price: 44.99,
    category: "Performance",
    image: "/images/pre-workout.jpg",
    isBestSeller: true,
    inStock: true,
  },
  {
    id: "7",
    name: "Multivitamin",
    description: "Complete daily multivitamin with minerals and antioxidants for overall health.",
    price: 29.99,
    category: "Vitamins",
    image: "/images/multivitamin.jpg",
    isBestSeller: false,
    inStock: true,
  },
  {
    id: "8",
    name: "Casein Protein",
    description: "Slow-digesting casein protein for overnight muscle recovery. 24g protein per serving.",
    price: 54.99,
    category: "Protein",
    image: "/images/casein.jpg",
    isBestSeller: false,
    inStock: true,
  },
];

// Dummy Orders Data
export const orders: Order[] = [
  {
    id: "ORD-001",
    customerName: "John Smith",
    customerEmail: "john.smith@email.com",
    customerPhone: "+1-555-0123",
    shippingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
    items: [
      { product: products[0], quantity: 1 },
      { product: products[1], quantity: 1 },
    ],
    total: 74.98,
    status: "pending",
    orderDate: "2024-01-15",
  },
  {
    id: "ORD-002",
    customerName: "Sarah Johnson",
    customerEmail: "sarah.j@email.com",
    customerPhone: "+1-555-0456",
    shippingAddress: {
      street: "456 Oak Ave",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90210",
      country: "USA",
    },
    items: [
      { product: products[2], quantity: 1 },
      { product: products[3], quantity: 1 },
      { product: products[6], quantity: 1 },
    ],
    total: 84.97,
    status: "processing",
    orderDate: "2024-01-14",
  },
  {
    id: "ORD-003",
    customerName: "Mike Davis",
    customerEmail: "mike.davis@email.com",
    customerPhone: "+1-555-0789",
    shippingAddress: {
      street: "789 Pine Rd",
      city: "Chicago",
      state: "IL",
      zipCode: "60601",
      country: "USA",
    },
    items: [
      { product: products[5], quantity: 1 },
    ],
    total: 44.99,
    status: "shipped",
    orderDate: "2024-01-13",
  },
  {
    id: "ORD-004",
    customerName: "Emily Wilson",
    customerEmail: "emily.w@email.com",
    customerPhone: "+1-555-0321",
    shippingAddress: {
      street: "321 Elm St",
      city: "Miami",
      state: "FL",
      zipCode: "33101",
      country: "USA",
    },
    items: [
      { product: products[4], quantity: 1 },
      { product: products[7], quantity: 1 },
    ],
    total: 94.98,
    status: "delivered",
    orderDate: "2024-01-12",
  },
  {
    id: "ORD-005",
    customerName: "David Brown",
    customerEmail: "david.brown@email.com",
    customerPhone: "+1-555-0654",
    shippingAddress: {
      street: "654 Maple Dr",
      city: "Seattle",
      state: "WA",
      zipCode: "98101",
      country: "USA",
    },
    items: [
      { product: products[0], quantity: 1 },
      { product: products[2], quantity: 1 },
      { product: products[5], quantity: 1 },
    ],
    total: 129.97,
    status: "pending",
    orderDate: "2024-01-11",
  },
];

// FAQ Data
export const faqs: FAQ[] = [
  {
    question: "What are the shipping options?",
    answer: "We offer standard shipping (3-5 business days) and express shipping (1-2 business days). Free shipping on orders over $50.",
  },
  {
    question: "Are your supplements FDA approved?",
    answer: "Our supplements are manufactured in FDA-registered facilities and follow Good Manufacturing Practices (GMP).",
  },
  {
    question: "Can I return products if I'm not satisfied?",
    answer: "Yes, we offer a 30-day money-back guarantee on all unopened products.",
  },
  {
    question: "Do you ship internationally?",
    answer: "Currently, we only ship within the United States. We're working on expanding to international markets.",
  },
  {
    question: "How should I store my supplements?",
    answer: "Store supplements in a cool, dry place away from direct sunlight. Keep them out of reach of children.",
  },
  {
    question: "Are your products suitable for vegetarians?",
    answer: "Many of our products are vegetarian-friendly. Check individual product labels for specific dietary information.",
  },
];

export const categories = ["All", "Protein", "Performance", "Vitamins", "Amino Acids"]; 