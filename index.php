<?php
include 'config.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>QuickBite - Quick to serve, Big on taste</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="auth-container">
        <div class="auth-content">
            <div class="auth-header">
                <h1>QuickBite</h1>
                <p>Quick to serve, Big on taste</p>
            </div>

            <div class="auth-card">
                <h2>Welcome Back</h2>
                
                <div class="auth-buttons">
                    <a href="login.php?role=customer" class="btn btn-primary">Login as Customer</a>
                    <a href="login.php?role=admin" class="btn btn-outline">Login as Admin</a>
                </div>

                <div class="auth-footer">
                    <p>Don't have an account?</p>
                    <a href="register.php" class="btn btn-ghost">Create Account</a>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
