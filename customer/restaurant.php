<?php
include '../config.php';

if (!isCustomer()) {
    redirect('../login.php?role=customer');
}

$restaurant_id = $_GET['id'] ?? 0;

// Fetch restaurant
$stmt = $conn->prepare("SELECT * FROM restaurants WHERE id = ?");
$stmt->bind_param("i", $restaurant_id);
$stmt->execute();
$restaurant = $stmt->get_result()->fetch_assoc();

if (!$restaurant) {
    redirect('home.php');
}

// Fetch products
$stmt = $conn->prepare("SELECT * FROM products WHERE restaurant_id = ?");
$stmt->bind_param("i", $restaurant_id);
$stmt->execute();
$products = $stmt->get_result();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo sanitize($restaurant['name']); ?> - QuickBite</title>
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
        <!-- Restaurant header removed here -->

        <section class="products-grid">
            <h3>Menu Items</h3>
            <div class="grid">
                <?php while ($product = $products->fetch_assoc()): ?>
                    <div class="product-card">
                        <img src="<?php echo $product['image_url']; ?>" alt="<?php echo sanitize($product['name']); ?>">
                        <h4><?php echo sanitize($product['name']); ?></h4>
                        <p><?php echo sanitize($product['description']); ?></p>
                        <p class="price">₱<?php echo number_format($product['price'], 2); ?></p>
                        <form method="POST" action="add_to_cart.php" class="add-to-cart">
                            <input type="hidden" name="product_id" value="<?php echo $product['id']; ?>">
                            <input type="number" name="quantity" value="1" min="1">
                            <button type="submit" class="btn btn-primary">Add to Cart</button>
                        </form>
                    </div>
                <?php endwhile; ?>
            </div>
        </section>
    </main>
</body>
</html>
