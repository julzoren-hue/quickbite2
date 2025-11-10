<?php
include '../config.php';

if (!isCustomer()) {
    redirect('../login.php?role=customer');
}

$cart = $_SESSION['cart'] ?? [];
$cart_items = [];
$total = 0;

if (!empty($cart)) {
    $ids = implode(',', array_keys($cart));
    $products = $conn->query("SELECT * FROM products WHERE id IN ($ids)");
    
    while ($product = $products->fetch_assoc()) {
        $quantity = $cart[$product['id']];
        $subtotal = $product['price'] * $quantity;
        $total += $subtotal;
        $cart_items[] = [
            'id' => $product['id'],
            'name' => $product['name'],
            'price' => $product['price'],
            'quantity' => $quantity,
            'subtotal' => $subtotal
        ];
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shopping Cart - QuickBite</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>
    <header class="navbar">
        <div class="container">
            <h1>QuickBite</h1>
            <nav>
                <a href="home.php">Home</a>
                <a href="cart.php">Cart</a>
                <a href="orders.php">Orders</a>
                <a href="profile.php">Profile</a>
                <a href="../logout.php">Logout</a>
            </nav>
        </div>
    </header>

    <main class="container">
        <h2>Shopping Cart</h2>

        <?php if ($_GET['success'] ?? false): ?>
            <div class="alert alert-success">Item added to cart!</div>
        <?php endif; ?>

        <?php if (empty($cart_items)): ?>
            <p class="empty-message">Your cart is empty</p>
            <a href="home.php" class="btn btn-primary">Continue Shopping</a>
        <?php else: ?>
            <table class="cart-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($cart_items as $item): ?>
                        <tr>
                            <td><?php echo sanitize($item['name']); ?></td>
                            <td>₱<?php echo number_format($item['price'], 2); ?></td>
                            <td>
                                <form method="POST" action="update_cart.php" style="display:inline;">
                                    <input type="hidden" name="product_id" value="<?php echo $item['id']; ?>">
                                    <input type="number" name="quantity" value="<?php echo $item['quantity']; ?>" min="1">
                                    <button type="submit" class="btn btn-small">Update</button>
                                </form>
                            </td>
                            <td>₱<?php echo number_format($item['subtotal'], 2); ?></td>
                            <td>
                                <a href="remove_from_cart.php?product_id=<?php echo $item['id']; ?>" class="btn btn-small btn-danger">Remove</a>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>

            <div class="cart-summary">
                <h3>Order Summary</h3>
                <p>Subtotal: ₱<?php echo number_format($total, 2); ?></p>
                <p>Delivery Fee: ₱50.00</p>
                <p class="total">Total: ₱<?php echo number_format($total + 50, 2); ?></p>
                <a href="checkout.php" class="btn btn-primary btn-block">Proceed to Checkout</a>
            </div>
        <?php endif; ?>
    </main>
</body>
</html>
