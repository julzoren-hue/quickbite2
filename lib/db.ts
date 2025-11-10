// Database utility for managing QuickBite data persistence
// Provides singleton instances for all data models

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  address: string
  role: "customer" | "admin"
  createdAt: string
}

interface Product {
  id: string
  name: string
  price: number
  description: string
  category: string
  shopId: string
  image?: string
  createdAt: string
}

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
}

interface Order {
  orderId: string
  userId?: string
  items: CartItem[]
  total: number
  status: "pending" | "preparing" | "on-delivery" | "delivered"
  deliveryAddress: string
  paymentMethod: string
  createdAt: string
}

class Database {
  private users: User[] = []
  private products: Product[] = []
  private orders: Order[] = []

  constructor() {
    this.loadFromStorage()
  }

  // Load data from localStorage
  private loadFromStorage() {
    try {
      const users = localStorage.getItem("db_users")
      const products = localStorage.getItem("db_products")
      const orders = localStorage.getItem("db_orders")

      this.users = users ? JSON.parse(users) : []
      this.products = products ? JSON.parse(products) : []
      this.orders = orders ? JSON.parse(orders) : []
    } catch (error) {
      console.error("Error loading from storage:", error)
    }
  }

  // Save data to localStorage
  private saveToStorage() {
    try {
      localStorage.setItem("db_users", JSON.stringify(this.users))
      localStorage.setItem("db_products", JSON.stringify(this.products))
      localStorage.setItem("db_orders", JSON.stringify(this.orders))
    } catch (error) {
      console.error("Error saving to storage:", error)
    }
  }

  // User operations
  createUser(user: Omit<User, "id" | "createdAt">): User {
    const newUser: User = {
      ...user,
      id: `user_${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    this.users.push(newUser)
    this.saveToStorage()
    return newUser
  }

  getUserByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email)
  }

  getUserById(id: string): User | undefined {
    return this.users.find((u) => u.id === id)
  }

  getAllUsers(): User[] {
    return this.users
  }

  updateUser(id: string, updates: Partial<User>): User | null {
    const index = this.users.findIndex((u) => u.id === id)
    if (index === -1) return null
    this.users[index] = { ...this.users[index], ...updates }
    this.saveToStorage()
    return this.users[index]
  }

  // Product operations
  createProduct(product: Omit<Product, "id" | "createdAt">): Product {
    const newProduct: Product = {
      ...product,
      id: `prod_${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    this.products.push(newProduct)
    this.saveToStorage()
    return newProduct
  }

  getProductById(id: string): Product | undefined {
    return this.products.find((p) => p.id === id)
  }

  getProductsByShop(shopId: string): Product[] {
    return this.products.filter((p) => p.shopId === shopId)
  }

  getAllProducts(): Product[] {
    return this.products
  }

  updateProduct(id: string, updates: Partial<Product>): Product | null {
    const index = this.products.findIndex((p) => p.id === id)
    if (index === -1) return null
    this.products[index] = { ...this.products[index], ...updates }
    this.saveToStorage()
    return this.products[index]
  }

  deleteProduct(id: string): boolean {
    const index = this.products.findIndex((p) => p.id === id)
    if (index === -1) return false
    this.products.splice(index, 1)
    this.saveToStorage()
    return true
  }

  // Order operations
  createOrder(order: Omit<Order, "orderId" | "createdAt">): Order {
    const newOrder: Order = {
      ...order,
      orderId: `ORD_${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    this.orders.push(newOrder)
    this.saveToStorage()
    return newOrder
  }

  getOrderById(orderId: string): Order | undefined {
    return this.orders.find((o) => o.orderId === orderId)
  }

  getOrdersByUser(userId: string): Order[] {
    return this.orders.filter((o) => o.userId === userId)
  }

  getAllOrders(): Order[] {
    return this.orders
  }

  updateOrder(orderId: string, updates: Partial<Order>): Order | null {
    const index = this.orders.findIndex((o) => o.orderId === orderId)
    if (index === -1) return null
    this.orders[index] = { ...this.orders[index], ...updates }
    this.saveToStorage()
    return this.orders[index]
  }

  // Statistics
  getTotalRevenue(): number {
    return this.orders.reduce((sum, order) => sum + order.total, 0)
  }

  getPendingOrdersCount(): number {
    return this.orders.filter((o) => o.status === "pending").length
  }

  getOrdersByStatus(status: Order["status"]): Order[] {
    return this.orders.filter((o) => o.status === status)
  }

  // Clear all data (for testing)
  clearAllData() {
    this.users = []
    this.products = []
    this.orders = []
    this.saveToStorage()
  }
}

// Singleton instance
let dbInstance: Database | null = null

export function getDatabase(): Database {
  if (!dbInstance) {
    dbInstance = new Database()
  }
  return dbInstance
}

export type { User, Product, CartItem, Order }
