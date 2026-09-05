db.products.insertOne({
  name: "iPhone 16",
  brand: "Apple",
  model: "A3290",
  category: "Mobile",
  subCategory: "Smartphone",
  price: 90000,
  stock: 50,
  sku: "IPH16-128-BLK",
  barcode: "9876543210123",
  warranty: "1 Year",
  rating: 4.8,
  totalReviews: 350,
  totalSold: 5000,
  isAvailable: true,
  isFeatured: true,
  countryOfOrigin: "India",
  manufacturer: "Apple India",
  weight: "187g",
  launchDate: ISODate("2025-01-05"),
  createdAt: ISODate("2025-01-01"),
  updatedAt: ISODate("2025-06-10"),

  reviews: [
    {
      user: "Jugal",
      rating: 5,
      comment: "Excellent",
      likes: 120,
      verifiedPurchase: true,
      date: ISODate("2025-01-10")
    },
    {
      user: "Rahul",
      rating: 4,
      comment: "Good",
      likes: 50,
      verifiedPurchase: false,
      date: ISODate("2025-01-12")
    }
  ],

  variants: [
    {
      color: "Black",
      storage: "128GB",
      ram: "8GB",
      price: 90000,
      stock: 20
    },
    {
      color: "Blue",
      storage: "256GB",
      ram: "8GB",
      price: 100000,
      stock: 15
    },
    {
      color: "White",
      storage: "512GB",
      ram: "12GB",
      price: 120000,
      stock: 10
    }
  ],

  sellers: [
    {
      name: "Amazon",
      city: "Delhi",
      rating: 4.8,
      deliveryDays: 2
    },
    {
      name: "Flipkart",
      city: "Mumbai",
      rating: 4.6,
      deliveryDays: 3
    }
  ],

  specifications: [
    {
      key: "Display",
      value: "6.7 inch OLED"
    },
    {
      key: "Processor",
      value: "A18 Bionic"
    },
    {
      key: "RAM",
      value: "8 GB"
    },
    {
      key: "Battery",
      value: "4500 mAh"
    },
    {
      key: "Camera",
      value: "48 MP"
    }
  ],

  offers: [
    {
      title: "Bank Discount",
      discount: 10,
      validTill: ISODate("2026-12-31")
    },
    {
      title: "Exchange Offer",
      discount: 15,
      validTill: ISODate("2026-10-31")
    }
  ],

  images: [
    {
      url: "iphone-front.jpg",
      type: "Front"
    },
    {
      url: "iphone-back.jpg",
      type: "Back"
    },
    {
      url: "iphone-side.jpg",
      type: "Side"
    }
  ],

  accessories: [
    {
      name: "Charger",
      price: 2000
    },
    {
      name: "Cover",
      price: 1500
    },
    {
      name: "Screen Guard",
      price: 800
    }
  ],

  serviceCenters: [
    {
      city: "Delhi",
      address: "Connaught Place"
    },
    {
      city: "Mumbai",
      address: "Andheri"
    }
  ],

  colors: [
    "Black",
    "Blue",
    "White"
  ],

  tags: [
    "5G",
    "Premium",
    "Flagship",
    "OLED"
  ]
})