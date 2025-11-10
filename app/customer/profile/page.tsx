"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Edit2, Settings, LogOut } from "lucide-react"

interface Order {
  orderId: string
  date: string
  items: any[]
  total: number
  status: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login?role=customer")
      return
    }

    setUser(JSON.parse(userData))

    const ordersData = JSON.parse(localStorage.getItem("orders") || "[]")
    setOrders(ordersData)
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
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/customer">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-primary">My Profile</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">Account Info</h2>
                <Link href="/customer/profile/edit">
                  <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                  <p className="font-medium text-foreground">
                    {user.firstName} {user.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="font-medium text-foreground">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Delivery Address</p>
                  <p className="font-medium text-foreground text-sm">{user.address}</p>
                </div>
              </div>
            </Card>

            {/* Settings */}
            <Card className="p-6 mt-4">
              <Link href="/customer/settings" className="w-full">
                <Button variant="outline" className="w-full justify-start hover:bg-primary/10 bg-transparent">
                  <Settings className="w-4 h-4 mr-2" />
                  Account Settings
                </Button>
              </Link>
            </Card>
          </div>

          {/* Order History */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">Order History</h2>
              {orders.length === 0 ? (
                <p className="text-muted-foreground">No orders yet. Start shopping!</p>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.orderId}
                      className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-semibold text-foreground">{order.orderId}</p>
                          <p className="text-sm text-muted-foreground">{new Date(order.date).toLocaleDateString()}</p>
                        </div>
                        <span
                          className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                            order.status === "delivered"
                              ? "bg-green-500/10 text-green-600"
                              : order.status === "pending"
                                ? "bg-yellow-500/10 text-yellow-600"
                                : "bg-blue-500/10 text-blue-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="mb-3">
                        <p className="text-sm text-muted-foreground mb-2">Items:</p>
                        <div className="text-sm space-y-1">
                          {order.items.map((item) => (
                            <p key={item.id} className="text-foreground">
                              {item.name} x {item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          ))}
                        </div>
                      </div>
                      <div className="pt-3 border-t border-border">
                        <p className="font-bold text-primary text-lg">Total: ${order.total.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
