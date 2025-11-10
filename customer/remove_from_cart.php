<?php
include '../config.php';

if (!isCustomer()) {
    redirect('../login.php?role=customer');
}

$product_id = $_GET['product_id'] ?? 0;
unset($_SESSION['cart'][$product_id]);

redirect('cart.php?removed=1');
?>
