<?php
include '../config.php';

if (!isCustomer()) {
    redirect('../login.php?role=customer');
}

// Fetch all restaurants
$restaurants = $conn->query("SELECT * FROM restaurants");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Home - QuickBite</title>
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
        <section class="hero">
            <h2>Welcome, <?php echo sanitize($_SESSION['first_name']); ?>!</h2>
        </section>

        <section class="restaurants-grid">
            <h3>Available Restaurants</h3>
            <div class="grid">
                <?php while ($restaurant = $restaurants->fetch_assoc()): ?>
                    <a href="restaurant.php?id=<?php echo $restaurant['id']; ?>" class="restaurant-card">
                        <img src="<?php echo $restaurant['image_url']; ?>" alt="<?php echo sanitize($restaurant['name']); ?>">
                        <h4><?php echo sanitize($restaurant['name']); ?></h4>
                        <p><?php echo sanitize($restaurant['description']); ?></p>
                        <span class="rating">⭐ <?php echo $restaurant['rating']; ?></span>
                        <span class="delivery">🚚 <?php echo $restaurant['delivery_time']; ?> min</span>
                    </a>
                <?php endwhile; ?>
            </div>
        </section>
    </main>
</body>
</html>
