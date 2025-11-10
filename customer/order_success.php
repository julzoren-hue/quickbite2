<?php
include '../config.php';

if (!isCustomer()) {
    redirect('../login.php?role=customer');
}

$order_id = $_GET['order_id'] ?? 0;

$stmt = $conn->prepare("SELECT * FROM orders WHERE id = ? AND user_id = ?");
$stmt->bind_param("ii", $order_id, $_SESSION['user_id']);
$stmt->execute();
$order = $stmt->get_result()->fetch_assoc();

if (!$order) {
    redirect('orders.php');
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order Success - QuickBite</title>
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
        <div class="success-message">
            <h2>Order Placed Successfully!</h2>
            <p>Your order #<?php echo $order_id; ?> has been confirmed.</p>
            <p>Status: <strong><?php echo ucfirst($order['status']); ?></strong></p>
            <p>Total Amount: ₱<?php echo number_format($order['total_amount'], 2); ?></p>
            <p>Delivery Address: <?php echo sanitize($order['delivery_address']); ?></p>
            <a href="orders.php" class="btn btn-primary">View My Orders</a>
            <a href="home.php" class="btn btn-ghost">Continue Shopping</a>
        </div>
    </main>
</body>
</html>
