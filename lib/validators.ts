// Data validation utilities for QuickBite

export const validators = {
  email: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  password: (password: string): { valid: boolean; message?: string } => {
    if (password.length < 6) {
      return { valid: false, message: "Password must be at least 6 characters" }
    }
    return { valid: true }
  },

  phone: (phone: string): boolean => {
    const phoneRegex = /^[\d\s\-+$$$$]+$/
    return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10
  },

  address: (address: string): boolean => {
    return address.length >= 5 && address.length <= 200
  },

  productPrice: (price: number): boolean => {
    return price > 0 && price <= 999.99
  },

  productName: (name: string): boolean => {
    return name.length >= 2 && name.length <= 100
  },

  productDescription: (description: string): boolean => {
    return description.length >= 10 && description.length <= 500
  },
}
