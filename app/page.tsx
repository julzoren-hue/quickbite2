"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function AuthChoice() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-2">QuickBite</h1>
          <p className="text-muted-foreground">Quick to serve, Big on taste</p>
        </div>

        <Card className="p-8 bg-card border-border shadow-lg">
          <h2 className="text-2xl font-bold text-center mb-8 text-foreground">Welcome Back</h2>

          <div className="space-y-4">
            <Link href="/login?role=customer" className="w-full">
              <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold rounded-lg">
                Login as Customer
              </Button>
            </Link>

            <Link href="/login?role=admin" className="w-full">
              <Button
                variant="outline"
                className="w-full h-12 border-primary text-primary hover:bg-primary/5 text-lg font-semibold rounded-lg bg-transparent"
              >
                Login as Admin
              </Button>
            </Link>
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-center text-sm text-muted-foreground mb-4">Don't have an account?</p>
            <Link href="/register" className="w-full">
              <Button variant="ghost" className="w-full h-10 text-primary hover:bg-primary/10">
                Create Account
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </main>
  )
}
