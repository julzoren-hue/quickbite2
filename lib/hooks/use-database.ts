"use client"

// React hook for accessing database in client components

import { useState } from "react"
import { getDatabase } from "../db"
import type { User, Product, Order } from "../db"

export function useDatabase() {
  const [db] = useState(() => getDatabase())

  return {
    // User operations
    createUser: (user: Parameters<typeof db.createUser>[0]) => db.createUser(user),
    getUserByEmail: (email: string) => db.getUserByEmail(email),
    getUserById: (id: string) => db.getUserById(id),
    getAllUsers: () => db.getAllUsers(),
    updateUser: (id: string, updates: Partial<User>) => db.updateUser(id, updates),

    // Product operations
    createProduct: (product: Parameters<typeof db.createProduct>[0]) => db.createProduct(product),
    getProductById: (id: string) => db.getProductById(id),
    getProductsByShop: (shopId: string) => db.getProductsByShop(shopId),
    getAllProducts: () => db.getAllProducts(),
    updateProduct: (id: string, updates: Partial<Product>) => db.updateProduct(id, updates),
    deleteProduct: (id: string) => db.deleteProduct(id),

    // Order operations
    createOrder: (order: Parameters<typeof db.createOrder>[0]) => db.createOrder(order),
    getOrderById: (orderId: string) => db.getOrderById(orderId),
    getOrdersByUser: (userId: string) => db.getOrdersByUser(userId),
    getAllOrders: () => db.getAllOrders(),
    updateOrder: (orderId: string, updates: Partial<Order>) => db.updateOrder(orderId, updates),

    // Statistics
    getTotalRevenue: () => db.getTotalRevenue(),
    getPendingOrdersCount: () => db.getPendingOrdersCount(),
    getOrdersByStatus: (status: Order["status"]) => db.getOrdersByStatus(status),
  }
}
