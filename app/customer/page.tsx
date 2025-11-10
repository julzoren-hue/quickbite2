"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ShoppingCart, LogOut, User } from "lucide-react"

interface Shop {
  id: string
  name: string
  category: string
  rating: number
  deliveryTime: string
  image: string
}

const shops: Shop[] = [
  {
    id: "1",
    name: "Pizza Palace",
    category: "Italian",
    rating: 4.8,
    deliveryTime: "20-30 mins",
    image: "/bustling-pizza-restaurant.png",
  },
  {
    id: "2",
    name: "Burger Haven",
    category: "American",
    rating: 4.5,
    deliveryTime: "15-25 mins",
    image: "/burger-restaurant.png",
  },
  {
    id: "3",
    name: "Sushi Dreams",
    category: "Japanese",
    rating: 4.9,
    deliveryTime: "25-35 mins",
    image: "/bustling-sushi-restaurant.png",
  },
  {
    id: "4",
    name: "Taco Fiesta",
    category: "Mexican",
    rating: 4.6,
    deliveryTime: "18-28 mins",
    image: "/vibrant-mexican-restaurant.png",
  },
]

export default function CustomerPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn")
    const userData = localStorage.getItem("user")

    if (!isLoggedIn) {
      router.push("/login?role=customer")
      return
    }

    if (userData) {
      setUser(JSON.parse(userData))
    }

    // Get cart count
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    setCartCount(cart.length)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("user")
    router.push("/")
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/customer" className="text-2xl font-bold text-primary">
            QuickBite
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/customer/cart">
              <Button variant="outline" size="sm" className="relative bg-transparent">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
            <Link href="/customer/profile">
              <Button variant="ghost" size="sm">
                <User className="w-4 h-4 mr-2" />
                {user.firstName}
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back, {user.firstName}!</h1>
          <p className="text-muted-foreground text-lg">Discover delicious food from your favorite restaurants</p>
        </div>

        {/* Shops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {shops.map((shop) => (
            <Link key={shop.id} href={`/customer/shop/${shop.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full cursor-pointer">
                <div className="relative overflow-hidden bg-muted h-48">
                  <img
                    src={shop.image || "/placeholder.svg"}
                    alt={shop.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-foreground">{shop.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{shop.category}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">
                      ⭐ {shop.rating} • {shop.deliveryTime}
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
