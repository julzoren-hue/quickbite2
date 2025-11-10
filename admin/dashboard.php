<?php
include '../config.php';

if (!isAdmin()) {
    redirect('../login.php?role=admin');
}

// Get statistics
$total_products = $conn->query("SELECT COUNT(*) as count FROM products")->fetch_assoc()['count'];
$total_orders = $conn->query("SELECT COUNT(*) as count FROM orders")->fetch_assoc()['count'];
$total_revenue = $conn->query("SELECT SUM(total_amount) as total FROM orders WHERE status = 'delivered'")->fetch_assoc()['total'] ?? 0;
$pending_orders = $conn->query("SELECT COUNT(*) as count FROM orders WHERE status = 'pending'")->fetch_assoc()['count'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - QuickBite</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>
    <header class="navbar">
        <div class="container">
            <h1>QuickBite Admin</h1>
            <nav>
                <a href="dashboard.php">Dashboard</a>
                <a href="products.php">Products</a>
                <a href="orders.php">Orders</a>
                <a href="settings.php">Settings</a>
                <a href="../logout.php">Logout</a>
            </nav>
        </div>
    </header>

    <main class="container">
        <h2>Admin Dashboard</h2>

        <div class="stats-grid">
            <div class="stat-card">
                <h4>Total Products</h4>
                <p class="stat-value"><?php echo $total_products; ?></p>
            </div>
            <div class="stat-card">
                <h4>Total Orders</h4>
                <p class="stat-value"><?php echo $total_orders; ?></p>
            </div>
            <div class="stat-card">
                <h4>Total Revenue</h4>
                <p class="stat-value">₱<?php echo number_format($total_revenue, 2); ?></p>
            </div>
            <div class="stat-card">
                <h4>Pending Orders</h4>
                <p class="stat-value"><?php echo $pending_orders; ?></p>
            </div>
        </div>

        <div class="admin-actions">
            <a href="products.php" class="btn btn-primary">Manage Products</a>
            <a href="orders.php" class="btn btn-secondary">Manage Orders</a>
        </div>
    </main>
</body>
</html>
