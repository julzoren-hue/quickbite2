"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, CheckCircle, Clock, Truck } from "lucide-react"

interface Order {
  orderId: string
  date: string
  items: any[]
  total: number
  status: string
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders") || "[]")
    setOrders(storedOrders)
  }, [])

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    const updatedOrders = orders.map((order) => (order.orderId === orderId ? { ...order, status: newStatus } : order))
    setOrders(updatedOrders)
    localStorage.setItem("orders", JSON.stringify(updatedOrders))
  }

  const filteredOrders = filter === "all" ? orders : orders.filter((order) => order.status === filter)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-500" />
      case "preparing":
        return <Clock className="w-5 h-5 text-blue-500" />
      case "on-delivery":
        return <Truck className="w-5 h-5 text-purple-500" />
      case "delivered":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/admin">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-primary">Order Management</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <Card className="p-4 mb-6">
          <div className="flex flex-wrap gap-3">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              onClick={() => setFilter("all")}
              className={filter === "all" ? "bg-primary hover:bg-primary/90" : ""}
            >
              All Orders ({orders.length})
            </Button>
            <Button
              variant={filter === "pending" ? "default" : "outline"}
              onClick={() => setFilter("pending")}
              className={filter === "pending" ? "bg-primary hover:bg-primary/90" : ""}
            >
              Pending ({orders.filter((o) => o.status === "pending").length})
            </Button>
            <Button
              variant={filter === "preparing" ? "default" : "outline"}
              onClick={() => setFilter("preparing")}
              className={filter === "preparing" ? "bg-primary hover:bg-primary/90" : ""}
            >
              Preparing ({orders.filter((o) => o.status === "preparing").length})
            </Button>
            <Button
              variant={filter === "delivered" ? "default" : "outline"}
              onClick={() => setFilter("delivered")}
              className={filter === "delivered" ? "bg-primary hover:bg-primary/90" : ""}
            >
              Delivered ({orders.filter((o) => o.status === "delivered").length})
            </Button>
          </div>
        </Card>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground text-lg">No orders found</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <Card key={order.orderId} className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Order ID</p>
                    <p className="font-bold text-foreground">{order.orderId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Date</p>
                    <p className="text-foreground">{new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total</p>
                    <p className="font-bold text-primary text-lg">${order.total.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.status)}
                      <span className="font-semibold text-foreground capitalize">{order.status}</span>
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">Items:</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                    {order.items.map((item) => (
                      <p key={item.id} className="text-muted-foreground">
                        {item.name} x {item.quantity}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Status Update */}
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-foreground mb-3">Update Status:</p>
                  <div className="flex flex-wrap gap-2">
                    {["pending", "preparing", "on-delivery", "delivered"].map((status) => (
                      <Button
                        key={status}
                        variant={order.status === status ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleStatusUpdate(order.orderId, status)}
                        className={order.status === status ? "bg-primary hover:bg-primary/90" : "hover:bg-muted"}
                      >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
