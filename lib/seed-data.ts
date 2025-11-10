// Seed initial data for development and testing

import { getDatabase } from "./db"

export function seedDatabase() {
  const db = getDatabase()

  // Check if data already exists
  if (db.getAllUsers().length > 0) {
    return
  }

  // Seed admin user
  db.createUser({
    email: "admin@quickbite.com",
    firstName: "Admin",
    lastName: "User",
    address: "123 Admin Street",
    role: "admin",
  })

  // Seed sample customers
  const customers = [
    db.createUser({
      email: "john@example.com",
      firstName: "John",
      lastName: "Doe",
      address: "456 Main St, City, State 12345",
      role: "customer",
    }),
    db.createUser({
      email: "jane@example.com",
      firstName: "Jane",
      lastName: "Smith",
      address: "789 Oak Ave, City, State 54321",
      role: "customer",
    }),
  ]

  // Seed products for Shop 1 (Pizza Palace)
  const pizzaProducts = [
    db.createProduct({
      name: "Margherita Pizza",
      price: 12.99,
      description: "Classic pizza with tomato, mozzarella, and fresh basil",
      category: "Italian",
      shopId: "1",
    }),
    db.createProduct({
      name: "Pepperoni Pizza",
      price: 14.99,
      description: "Loaded with pepperoni and extra cheese",
      category: "Italian",
      shopId: "1",
    }),
    db.createProduct({
      name: "Vegetarian Pizza",
      price: 13.99,
      description: "Fresh vegetables and cheese",
      category: "Italian",
      shopId: "1",
    }),
  ]

  // Seed products for Shop 2 (Burger Haven)
  const burgerProducts = [
    db.createProduct({
      name: "Classic Burger",
      price: 9.99,
      description: "Juicy beef patty with lettuce, tomato, and special sauce",
      category: "American",
      shopId: "2",
    }),
    db.createProduct({
      name: "Double Deluxe",
      price: 12.99,
      description: "Two beef patties with double cheese and bacon",
      category: "American",
      shopId: "2",
    }),
    db.createProduct({
      name: "Chicken Burger",
      price: 10.99,
      description: "Crispy fried chicken breast with mayo and pickles",
      category: "American",
      shopId: "2",
    }),
  ]

  // Seed products for Shop 3 (Sushi Dreams)
  const sushiProducts = [
    db.createProduct({
      name: "California Roll",
      price: 10.99,
      description: "Crab, avocado, and cucumber wrapped in rice and nori",
      category: "Japanese",
      shopId: "3",
    }),
    db.createProduct({
      name: "Salmon Nigiri",
      price: 13.99,
      description: "Fresh salmon on top of perfectly seasoned rice",
      category: "Japanese",
      shopId: "3",
    }),
    db.createProduct({
      name: "Dragon Roll",
      price: 15.99,
      description: "Eel, cucumber, avocado with sesame seeds",
      category: "Japanese",
      shopId: "3",
    }),
  ]

  // Seed products for Shop 4 (Taco Fiesta)
  const tacoProducts = [
    db.createProduct({
      name: "Beef Tacos",
      price: 8.99,
      description: "Three soft tortillas with seasoned beef and toppings",
      category: "Mexican",
      shopId: "4",
    }),
    db.createProduct({
      name: "Chicken Burrito",
      price: 11.99,
      description: "Grilled tortilla stuffed with chicken, rice, and beans",
      category: "Mexican",
      shopId: "4",
    }),
    db.createProduct({
      name: "Enchiladas Verdes",
      price: 12.99,
      description: "Corn tortillas with chicken and green sauce",
      category: "Mexican",
      shopId: "4",
    }),
  ]

  // Seed sample orders
  db.createOrder({
    userId: customers[0].id,
    items: [
      {
        id: pizzaProducts[0].id,
        name: pizzaProducts[0].name,
        price: pizzaProducts[0].price,
        quantity: 2,
        image: "/placeholder.svg",
      },
      {
        id: burgerProducts[0].id,
        name: burgerProducts[0].name,
        price: burgerProducts[0].price,
        quantity: 1,
        image: "/placeholder.svg",
      },
    ],
    total: 12.99 * 2 + 9.99,
    status: "delivered",
    deliveryAddress: customers[0].address,
    paymentMethod: "card",
  })

  db.createOrder({
    userId: customers[1].id,
    items: [
      {
        id: sushiProducts[1].id,
        name: sushiProducts[1].name,
        price: sushiProducts[1].price,
        quantity: 1,
        image: "/placeholder.svg",
      },
      {
        id: sushiProducts[0].id,
        name: sushiProducts[0].name,
        price: sushiProducts[0].price,
        quantity: 1,
        image: "/placeholder.svg",
      },
    ],
    total: 13.99 + 10.99,
    status: "pending",
    deliveryAddress: customers[1].address,
    paymentMethod: "cash",
  })

  console.log("Database seeded successfully!")
}
