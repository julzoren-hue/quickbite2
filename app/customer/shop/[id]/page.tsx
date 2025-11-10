"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ShoppingCart, ArrowLeft } from "lucide-react"

interface Product {
  id: string
  name: string
  price: number
  description: string
  image: string
  shopId: string
}

const products: Record<string, Product[]> = {
  "1": [
    {
      id: "p1",
      shopId: "1",
      name: "Margherita Pizza",
      price: 12.99,
      description: "Classic pizza with tomato, mozzarella, and fresh basil",
      image: "/margherita-pizza.png",
    },
    {
      id: "p2",
      shopId: "1",
      name: "Pepperoni Pizza",
      price: 14.99,
      description: "Loaded with pepperoni and extra cheese",
      image: "/pepperoni-pizza.png",
    },
  ],
  "2": [
    {
      id: "p3",
      shopId: "2",
      name: "Classic Burger",
      price: 9.99,
      description: "Juicy beef patty with lettuce, tomato, and special sauce",
      image: "/classic-beef-burger.png",
    },
    {
      id: "p4",
      shopId: "2",
      name: "Double Deluxe",
      price: 12.99,
      description: "Two beef patties with double cheese and bacon",
      image: "/double-burger.png",
    },
  ],
  "3": [
    {
      id: "p5",
      shopId: "3",
      name: "California Roll",
      price: 10.99,
      description: "Crab, avocado, and cucumber wrapped in rice and nori",
      image: "/california-roll.png",
    },
    {
      id: "p6",
      shopId: "3",
      name: "Salmon Nigiri",
      price: 13.99,
      description: "Fresh salmon on top of perfectly seasoned rice",
      image: "/salmon-nigiri.png",
    },
  ],
  "4": [
    {
      id: "p7",
      shopId: "4",
      name: "Beef Tacos",
      price: 8.99,
      description: "Three soft tortillas with seasoned beef and toppings",
      image: "/beef-tacos.jpg",
    },
    {
      id: "p8",
      shopId: "4",
      name: "Chicken Burrito",
      price: 11.99,
      description: "Grilled tortilla stuffed with chicken, rice, and beans",
      image: "/chicken-burrito.png",
    },
  ],
}

export default function ShopPage() {
  const router = useRouter()
  const params = useParams()
  const shopId = params.id as string

  const [shopProducts, setShopProducts] = useState<Product[]>([])

  useEffect(() => {
    setShopProducts(products[shopId] || [])
  }, [shopId])

  const handleAddToCart = (product: Product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    const existingItem = cart.find((item: any) => item.id === product.id)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({ ...product, quantity: 1 })
    }

    localStorage.setItem("cart", JSON.stringify(cart))
    alert(`${product.name} added to cart!`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/customer">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/customer" className="text-2xl font-bold text-primary">
              QuickBite
            </Link>
          </div>
          <Link href="/customer/cart">
            <Button variant="outline" size="sm">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Shop Menu</h1>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shopProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative overflow-hidden bg-muted h-48">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-foreground mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
                  <Button size="sm" onClick={() => handleAddToCart(product)}>
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
