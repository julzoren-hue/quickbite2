# QuickBite - Food Delivery System

A complete PHP-based food delivery platform with customer and admin interfaces.

## Setup Instructions

### 1. Database Setup
1. Import the SQL schema from `database/quickbite.sql` into your MySQL database
   - Create a new database: `quickbite`
   - Import the SQL file using phpMyAdmin or command line:
     \`\`\`
     mysql -u root -p quickbite < database/quickbite.sql
     \`\`\`

### 2. Configuration
1. Edit `config.php` and update database credentials:
   \`\`\`php
   define('DB_HOST', 'localhost');
   define('DB_USER', 'root');
   define('DB_PASS', '');
   define('DB_NAME', 'quickbite');
   \`\`\`

### 3. Directory Structure
\`\`\`
quickbite/
├── config.php                 # Database configuration
├── index.php                  # Authentication choice
├── login.php                  # Login page
├── register.php              # Registration page
├── logout.php                # Logout
├── customer/
│   ├── home.php             # Customer home
│   ├── restaurant.php       # Restaurant menu
│   ├── cart.php             # Shopping cart
│   ├── checkout.php         # Checkout page
│   ├── order_success.php    # Order confirmation
│   ├── orders.php           # Order history
│   ├── order_detail.php     # Order details
│   ├── profile.php          # Customer profile
│   ├── edit_profile.php     # Edit profile
│   ├── change_password.php  # Change password
│   ├── add_to_cart.php      # Add to cart action
│   ├── update_cart.php      # Update cart action
│   └── remove_from_cart.php # Remove from cart action
├── admin/
│   ├── dashboard.php        # Admin dashboard
│   ├── products.php         # Product management
│   ├── orders.php           # Order management
│   └── settings.php         # Admin settings
├── css/
│   └── style.css            # Stylesheet
└── database/
    └── quickbite.sql        # Database schema
\`\`\`

### 4. Running the Application
1. Place the `quickbite` folder in your web server's document root (htdocs for XAMPP)
2. Access the application:
   \`\`\`
   http://localhost/quickbite
   \`\`\`

### 5. Test Credentials
After importing the database, create test accounts:
- **Customer Login**: Create via register page
- **Admin Login**: Create via register page with admin role
  - Or insert directly into database with role 'admin'

## Features

### Customer Features
- User registration and login
- Browse restaurants and products
- Add products to cart
- Checkout and place orders
- Track order status
- View order history
- Edit profile
- Change password

### Admin Features
- Login and dashboard
- Product management (add, edit, delete)
- Order management and status updates
- View statistics (revenue, orders, products)
- Change password

## Database Schema

### Tables
1. **users** - Store customer and admin accounts
2. **restaurants** - Store restaurant information
3. **products** - Store menu items
4. **orders** - Store customer orders
5. **order_items** - Store items in each order

## Security Features
- Password hashing with PHP's password_hash()
- SQL injection prevention with prepared statements
- Input sanitization with htmlspecialchars()
- Session-based authentication
- CSRF protection ready

## Notes
- All prices are in Philippine Pesos (₱)
- Delivery fee is fixed at ₱50
- Order status workflow: pending → preparing → on-delivery → delivered
- Images are stored as URLs (update with actual image paths)

## Troubleshooting

### Database Connection Error
- Check `config.php` credentials
- Ensure MySQL server is running
- Verify database name is correct

### Session Issues
- Clear browser cookies
- Ensure PHP sessions are enabled
- Check file permissions on server

### Images Not Showing
- Update image URLs in database
- Ensure image paths are correct
- Check image file permissions

## Support
For issues or questions, check the file structure and database setup first.
