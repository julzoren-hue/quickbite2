<?php
include '../config.php';

if (!isCustomer()) {
    redirect('../login.php?role=customer');
}

$cart = $_SESSION['cart'] ?? [];
if (empty($cart)) {
    redirect('cart.php');
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $delivery_address = sanitize($_POST['delivery_address']);
    $payment_method = sanitize($_POST['payment_method']);

    // Calculate total
    $ids = implode(',', array_keys($cart));
    $products = $conn->query("SELECT id, price FROM products WHERE id IN ($ids)");
    $total = 0;
    
    while ($product = $products->fetch_assoc()) {
        $total += $product['price'] * $cart[$product['id']];
    }
    $total += 50; // Delivery fee

    // Create order
    $stmt = $conn->prepare("INSERT INTO orders (user_id, total_amount, delivery_address, payment_method) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("idss", $_SESSION['user_id'], $total, $delivery_address, $payment_method);

    if ($stmt->execute()) {
        $order_id = $stmt->insert_id;

        // Add order items
        $stmt = $conn->prepare("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)");
        
        foreach ($cart as $product_id => $quantity) {
            $product = $conn->query("SELECT price FROM products WHERE id = $product_id")->fetch_assoc();
            $price = $product['price'];
            $stmt->bind_param("iiii", $order_id, $product_id, $quantity, $price);
            $stmt->execute();
        }

        // Clear cart
        unset($_SESSION['cart']);

        redirect('order_success.php?order_id=' . $order_id);
    } else {
        $error = 'Failed to create order. Please try again.';
    }
}

// Get user address
$stmt = $conn->prepare("SELECT address FROM users WHERE id = ?");
$stmt->bind_param("i", $_SESSION['user_id']);
$stmt->execute();
$user = $stmt->get_result()->fetch_assoc();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Checkout - QuickBite</title>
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
        <h2>Checkout</h2>

        <?php if ($error): ?>
            <div class="alert alert-error"><?php echo $error; ?></div>
        <?php endif; ?>

        <form method="POST" class="form">
            <div class="form-group">
                <label for="delivery_address">Delivery Address</label>
                <textarea id="delivery_address" name="delivery_address" required><?php echo sanitize($user['address']); ?></textarea>
            </div>

            <div class="form-group">
                <label for="payment_method">Payment Method</label>
                <select id="payment_method" name="payment_method" required>
                    <option value="">Select a payment method</option>
                    <option value="cash">Cash on Delivery</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="gcash">GCash</option>
                </select>
            </div>

            <button type="submit" class="btn btn-primary btn-block">Place Order</button>
        </form>
    </main>
</body>
</html>
