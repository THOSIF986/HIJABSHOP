# BUSHRA HIJABS Admin Panel Guide

## Accessing the Admin Panel

### Method 1: Admin Button
Click the small "Admin" button at the bottom-right corner of the store page (appears semi-transparent, becomes visible on hover).

### Method 2: Direct URL
Add `#admin` to the end of your application URL:
```
https://your-app-url.com/#admin
```

## Admin Login Credentials

**Username:** `admin`  
**Password:** `bushra2025`

> ⚠️ Note: In a production environment, change these credentials in `/supabase/functions/server/index.tsx`

## Admin Features

### 1. Dashboard
- Overview of key metrics:
  - Total Products
  - Total Orders
  - Total Customers
  - Total Revenue
- Recent orders list
- Quick access to all management sections

### 2. Products Management
- **View all products** in a searchable table
- **Add new products** with:
  - Name, price, and original price
  - Product images (URL)
  - Category assignment
  - Color variants (hex codes)
  - Description
  - Tags (New Arrival, Best Seller)
- **Edit existing products**
- **Delete products**
- Products are automatically synced with the store frontend

### 3. Orders Management
- View all customer orders
- Filter orders by status:
  - Pending
  - Processing
  - Shipped
  - Delivered
  - Cancelled
- Search orders by customer name, email, or order ID
- View detailed order information
- Update order status
- Track order timeline

### 4. Customers Management
- View all registered customers
- Search customers by name or email
- View customer details:
  - Contact information
  - Total orders
  - Total amount spent
  - Join date

### 5. Coupons Management
- Create discount coupons with:
  - Coupon code
  - Discount type (percentage or fixed amount)
  - Minimum purchase requirement
  - Maximum discount cap
  - Expiry date
  - Usage limits
- View active and expired coupons
- Track coupon usage statistics
- Delete coupons

### 6. Reviews Management
- View all product reviews
- Monitor customer feedback
- See ratings and comments
- Track review dates

### 7. Delivery Management
- Placeholder for delivery tracking features
- Manage shipping partners
- Configure delivery zones

### 8. Custom Designs Management
- Placeholder for custom hijab design requests
- Manage personalized orders

### 9. Analytics
- Detailed business metrics
- Revenue tracking
- Performance charts (to be implemented)

## Data Storage

All data is stored in Supabase using the KV (Key-Value) store:
- **Products:** `product:{timestamp}`
- **Orders:** `order:{timestamp}`
- **Customers:** `customer:{email}`
- **Coupons:** `coupon:{code}`
- **Reviews:** `review:{id}`

## API Endpoints

The admin panel communicates with the following backend endpoints:

### Authentication
- `POST /admin/login` - Admin login

### Products
- `GET /admin/products` - Get all products
- `POST /admin/products` - Create product
- `PUT /admin/products/:id` - Update product
- `DELETE /admin/products/:id` - Delete product

### Orders
- `GET /admin/orders` - Get all orders
- `PUT /admin/orders/:id` - Update order status

### Customers
- `GET /admin/customers` - Get all customers

### Coupons
- `GET /admin/coupons` - Get all coupons
- `POST /admin/coupons` - Create coupon
- `DELETE /admin/coupons/:id` - Delete coupon

### Reviews
- `GET /admin/reviews` - Get all reviews

### Analytics
- `GET /admin/analytics` - Get dashboard statistics

## Navigation

- Click on any menu item in the left sidebar to navigate between sections
- Use the "View Store" button in the top-right to return to the customer-facing store
- Click "Logout" at the bottom of the sidebar to sign out

## Tips

1. **Product Images:** Use Unsplash URLs or any publicly accessible image URL
2. **Colors:** Enter hex color codes separated by commas (e.g., `#000000, #FFFFFF, #FF0000`)
3. **Categories:** Keep categories consistent for better organization
4. **Orders:** Orders are automatically created when customers complete checkout on the store
5. **Search:** Use the search bars to quickly find products, orders, or customers

## Store Integration

Products created in the admin panel automatically appear in the store:
- The store fetches products from the backend on page load
- If no products exist in the database, default mock products are shown
- Add products through the admin panel to populate the live store

## Future Enhancements

Potential features to add:
- Image upload functionality
- Advanced analytics charts
- Email notifications for orders
- Inventory management
- Multi-admin user support with roles
- Export data to CSV
- Bulk product operations
- Customer messaging system
