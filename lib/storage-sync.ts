// Synchronization layer between old localStorage format and new database

import { getDatabase } from "./db"

/**
 * Migrate data from old localStorage format to new database
 * This ensures backward compatibility with existing apps
 */
export function migrateFromLegacyStorage() {
  const db = getDatabase()

  // Migrate legacy users
  const legacyCustomers = JSON.parse(localStorage.getItem("customers") || "[]")
  const legacyUser = localStorage.getItem("user")

  if (legacyCustomers.length > 0) {
    legacyCustomers.forEach((customer: any) => {
      const existing = db.getUserByEmail(customer.email)
      if (!existing) {
        db.createUser({
          email: customer.email,
          firstName: customer.firstName || "Customer",
          lastName: customer.lastName || "",
          address: customer.address || "",
          role: "customer",
        })
      }
    })
  }

  // Migrate legacy admin products
  const legacyAdminProducts = JSON.parse(localStorage.getItem("adminProducts") || "[]")
  legacyAdminProducts.forEach((product: any) => {
    const existing = db.getProductById(product.id)
    if (!existing) {
      db.createProduct({
        name: product.name,
        price: product.price,
        description: product.description,
        category: product.category,
        shopId: product.shopId || "1",
      })
    }
  })

  // Migrate legacy orders
  const legacyOrders = JSON.parse(localStorage.getItem("orders") || "[]")
  legacyOrders.forEach((order: any) => {
    const existing = db.getOrderById(order.orderId)
    if (!existing) {
      db.createOrder({
        items: order.items || [],
        total: order.total,
        status: order.status || "pending",
        deliveryAddress: order.deliveryAddress || "",
        paymentMethod: order.paymentMethod || "card",
      })
    }
  })

  console.log("Legacy data migration completed")
}

/**
 * Sync database changes back to legacy localStorage format for backward compatibility
 */
export function syncToLegacyStorage() {
  const db = getDatabase()

  // Sync products
  localStorage.setItem("adminProducts", JSON.stringify(db.getAllProducts()))

  // Sync orders
  localStorage.setItem("orders", JSON.stringify(db.getAllOrders()))

  // Sync users
  const customers = db.getAllUsers().filter((u) => u.role === "customer")
  localStorage.setItem(
    "customers",
    JSON.stringify(
      customers.map((u) => ({ email: u.email, firstName: u.firstName, lastName: u.lastName, address: u.address })),
    ),
  )
}
