<?php
include '../config.php';

if (!isCustomer()) {
    redirect('../login.php?role=customer');
}

$stmt = $conn->prepare("SELECT * FROM users WHERE id = ?");
$stmt->bind_param("i", $_SESSION['user_id']);
$stmt->execute();
$user = $stmt->get_result()->fetch_assoc();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profile - QuickBite</title>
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
        <h2>My Profile</h2>

        <div class="profile-card">
            <h3>Account Information</h3>
            <p><strong>Name:</strong> <?php echo sanitize($user['first_name'] . ' ' . $user['last_name']); ?></p>
            <p><strong>Email:</strong> <?php echo sanitize($user['email']); ?></p>
            <p><strong>Address:</strong> <?php echo sanitize($user['address']); ?></p>
            <p><strong>Phone:</strong> <?php echo sanitize($user['phone'] ?? 'Not provided'); ?></p>

            <a href="edit_profile.php" class="btn btn-primary">Edit Profile</a>
            <a href="change_password.php" class="btn btn-secondary">Change Password</a>
        </div>
    </main>
</body>
</html>
