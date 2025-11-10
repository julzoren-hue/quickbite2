// Database initialization script
// Run this to set up the initial database with seed data

import { seedDatabase } from "../lib/seed-data"
import { migrateFromLegacyStorage } from "../lib/storage-sync"

// This script initializes the database
// In a real app, this would run on server startup or as a separate CLI command

export function initializeDatabase() {
  console.log("Initializing QuickBite database...")

  try {
    // Migrate any existing legacy data
    migrateFromLegacyStorage()

    // Seed initial data if needed
    seedDatabase()

    console.log("Database initialization complete!")
  } catch (error) {
    console.error("Failed to initialize database:", error)
    throw error
  }
}

// Initialize on import if in browser environment
if (typeof window !== "undefined") {
  // Only initialize once
  if (!sessionStorage.getItem("db_initialized")) {
    initializeDatabase()
    sessionStorage.setItem("db_initialized", "true")
  }
}
