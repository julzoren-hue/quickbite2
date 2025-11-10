// Centralized error handling for QuickBite

export class QuickBiteError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode = 400,
  ) {
    super(message)
    this.name = "QuickBiteError"
  }
}

export const errors = {
  USER_NOT_FOUND: new QuickBiteError("USER_NOT_FOUND", "User not found", 404),
  PRODUCT_NOT_FOUND: new QuickBiteError("PRODUCT_NOT_FOUND", "Product not found", 404),
  ORDER_NOT_FOUND: new QuickBiteError("ORDER_NOT_FOUND", "Order not found", 404),
  INVALID_CREDENTIALS: new QuickBiteError("INVALID_CREDENTIALS", "Invalid email or password", 401),
  INVALID_EMAIL: new QuickBiteError("INVALID_EMAIL", "Invalid email format", 400),
  WEAK_PASSWORD: new QuickBiteError("WEAK_PASSWORD", "Password is too weak", 400),
  USER_EXISTS: new QuickBiteError("USER_EXISTS", "User with this email already exists", 409),
  INVALID_CART: new QuickBiteError("INVALID_CART", "Invalid cart data", 400),
  ORDER_FAILED: new QuickBiteError("ORDER_FAILED", "Failed to create order", 500),
}

export function handleError(error: unknown): { message: string; code: string; statusCode: number } {
  if (error instanceof QuickBiteError) {
    return {
      message: error.message,
      code: error.code,
      statusCode: error.statusCode,
    }
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      code: "UNKNOWN_ERROR",
      statusCode: 500,
    }
  }

  return {
    message: "An unknown error occurred",
    code: "UNKNOWN_ERROR",
    statusCode: 500,
  }
}
