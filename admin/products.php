<?php
include '../config.php';

if (!isAdmin()) {
    redirect('../login.php?role=admin');
}

$error = '';
$success = '';

// Handle product deletion
if (isset($_GET['delete'])) {
    $product_id = (int)$_GET['delete'];
    $stmt = $conn->prepare("DELETE FROM products WHERE id = ?");
    $stmt->bind_param("i", $product_id);
    if ($stmt->execute()) {
        $success = 'Product deleted successfully';
    } else {
        $error = 'Failed to delete product';
    }
}

// Handle product creation/update
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = sanitize($_POST['name']);
    $description = sanitize($_POST['description']);
    $price = (float)$_POST['price'];
    $restaurant_id = (int)$_POST['restaurant_id'];
    $category = sanitize($_POST['category']);
    $image_url = sanitize($_POST['image_url']);

    if (empty($name) || $price <= 0) {
        $error = 'Invalid product data';
    } else {
        if (isset($_POST['product_id']) && $_POST['product_id'] > 0) {
            // Update
            $product_id = (int)$_POST['product_id'];
            $stmt = $conn->prepare("UPDATE products SET name = ?, description = ?, price = ?, restaurant_id = ?, category = ?, image_url = ? WHERE id = ?");
            $stmt->bind_param("ssdissi", $name, $description, $price, $restaurant_id, $category, $image_url, $product_id);
        } else {
            // Create
            $stmt = $conn->prepare("INSERT INTO products (name, description, price, restaurant_id, category, image_url) VALUES (?, ?, ?, ?, ?, ?)");
            $stmt->bind_param("ssdis", $name, $description, $price, $restaurant_id, $category, $image_url);
        }

        if ($stmt->execute()) {
            $success = 'Product saved successfully';
        } else {
            $error = 'Failed to save product';
        }
    }
}

// Fetch products
$products = $conn->query("SELECT p.*, r.name as restaurant_name FROM products p LEFT JOIN restaurants r ON p.restaurant_id = r.id");
$restaurants = $conn->query("SELECT * FROM restaurants");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Management - QuickBite</title>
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
        <h2>Product Management</h2>

        <?php if ($error): ?>
            <div class="alert alert-error"><?php echo $error; ?></div>
        <?php endif; ?>

        <?php if ($success): ?>
            <div class="alert alert-success"><?php echo $success; ?></div>
        <?php endif; ?>

        <form method="POST" class="form">
            <div class="form-group">
                <label for="name">Product Name</label>
                <input type="text" id="name" name="name" required>
            </div>

            <div class="form-group">
                <label for="description">Description</label>
                <textarea id="description" name="description"></textarea>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="price">Price</label>
                    <input type="number" id="price" name="price" step="0.01" required>
                </div>
                <div class="form-group">
                    <label for="restaurant_id">Restaurant</label>
                    <select id="restaurant_id" name="restaurant_id" required>
                        <option value="">Select restaurant</option>
                        <?php while ($restaurant = $restaurants->fetch_assoc()): ?>
                            <option value="<?php echo $restaurant['id']; ?>"><?php echo sanitize($restaurant['name']); ?></option>
                        <?php endwhile; ?>
                    </select>
                </div>
                <div class="form-group">
                    <label for="category">Category</label>
                    <input type="text" id="category" name="category">
                </div>
            </div>

            <div class="form-group">
                <label for="image_url">Image URL</label>
                <input type="url" id="image_url" name="image_url">
            </div>

            <button type="submit" class="btn btn-primary">Add/Update Product</button>
        </form>

        <h3>Products List</h3>
        <table class="products-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Restaurant</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <?php while ($product = $products->fetch_assoc()): ?>
                    <tr>
                        <td><?php echo sanitize($product['name']); ?></td>
                        <td><?php echo sanitize($product['restaurant_name']); ?></td>
                        <td>₱<?php echo number_format($product['price'], 2); ?></td>
                        <td><?php echo sanitize($product['category'] ?? 'N/A'); ?></td>
                        <td>
                            <a href="products.php?delete=<?php echo $product['id']; ?>" class="btn btn-small btn-danger" onclick="return confirm('Delete this product?')">Delete</a>
                        </td>
                    </tr>
                <?php endwhile; ?>
            </tbody>
        </table>
    </main>
</body>
</html>
