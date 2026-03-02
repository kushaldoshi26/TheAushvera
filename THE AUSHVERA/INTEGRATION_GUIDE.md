# AUSHVERA - Admin to Frontend Integration Guide

## 🎯 Overview
Complete integration between Laravel admin panel and frontend with feature testing capabilities.

## 🚀 Quick Start

### Access Feature Tester
```
http://localhost:8000/tester.html
```

### Admin Panel
```
http://localhost:8000/admin
```

### Frontend
```
http://localhost:8000/
```

## ✅ Completed Integrations

### 1. Banner Management (Admin → Frontend)
**Admin Side:**
- Create/Edit/Delete banners at `/admin/banners`
- Set rotation time (1-60 seconds)
- Schedule with start/end dates
- Set display order
- Activate/Deactivate banners

**Frontend Side:**
- Home page automatically loads active banners from database
- Respects rotation time settings
- Filters by date schedule (only shows banners within valid date range)
- Sorts by display order
- Auto-rotates based on individual banner rotation_time

**API Endpoint:**
```
GET /api/banners (Public - No auth required)
```

### 2. Coupon Management (Admin → Frontend)
**Admin Side:**
- Create/Edit/Delete coupons at `/admin/coupons`
- Set discount type (percentage/fixed)
- Set discount value
- Set expiry date
- Activate/Deactivate coupons

**Frontend Side:**
- Cart page has coupon input field
- Validates coupon in real-time
- Applies discount automatically
- Shows discount amount in cart summary

**API Endpoints:**
```
POST /api/coupons/validate (Public - No auth required)
GET /api/admin/coupons (Admin only)
POST /api/admin/coupons (Admin only)
PUT /api/admin/coupons/{id}/toggle (Admin only)
DELETE /api/admin/coupons/{id} (Admin only)
```

### 3. Product Management (Admin → Frontend)
**Admin Side:**
- Full CRUD at `/admin/products`
- Manage stock, pricing, images
- Activate/Deactivate products

**Frontend Side:**
- Product listing page
- Product detail page
- Cart integration
- Stock validation

**API Endpoints:**
```
GET /api/products (Public)
GET /api/products/{id} (Public)
POST /api/admin/products (Admin only)
PUT /api/admin/products/{id} (Admin only)
DELETE /api/admin/products/{id} (Admin only)
```

### 4. Order Management (Admin → Frontend)
**Admin Side:**
- View all orders at `/admin/orders`
- Update order status
- View order details
- Track payment status

**Frontend Side:**
- Checkout process
- Order history in profile
- Order tracking

**API Endpoints:**
```
POST /api/checkout (Auth required)
GET /api/orders (Auth required)
GET /api/orders/{id} (Auth required)
PUT /api/admin/orders/{id}/status (Admin only)
```

### 5. Review Management (Admin → Frontend)
**Admin Side:**
- View all reviews at `/admin/reviews`
- Approve/Reject reviews
- Delete reviews

**Frontend Side:**
- Product page shows approved reviews
- Users can submit reviews
- Rating display

**API Endpoints:**
```
GET /api/products/{id}/reviews (Public)
POST /api/reviews (Auth required)
GET /api/admin/reviews (Admin only)
PUT /api/admin/reviews/{id}/toggle (Admin only)
DELETE /api/admin/reviews/{id} (Admin only)
```

## 🧪 Feature Tester Usage

### Authentication Flow
1. **Register User** - Create new account
2. **Login** - Get auth token (stored automatically)
3. **Get User Info** - Verify logged in user
4. **Logout** - Clear session

### Banner Testing
1. Login as admin
2. Create banner with title, image URL, rotation time
3. Visit home page to see banner in carousel
4. Banner rotates based on rotation_time setting

### Coupon Testing
1. Login as admin
2. Create coupon (e.g., SAVE20, 20%, percentage)
3. Add products to cart
4. Apply coupon code in cart page
5. See discount applied

### Product Testing
1. Create product as admin
2. View product on frontend
3. Add to cart
4. Complete checkout

### Order Testing
1. Add products to cart
2. Proceed to checkout
3. View order in profile
4. Admin can update order status

## 🔧 Database Schema

### Banners Table
```sql
- id
- title
- image_url
- link_url (optional)
- display_order (default: 0)
- rotation_time (default: 5 seconds)
- start_date (optional)
- end_date (optional)
- is_active (default: true)
- click_count (for analytics)
- view_count (for analytics)
- created_at
- updated_at
```

### Coupons Table
```sql
- id
- code (unique)
- type (percentage/fixed)
- value
- min_order_amount (optional)
- usage_limit (optional)
- used_count
- valid_from (optional)
- valid_until (optional)
- is_active (default: true)
- created_at
- updated_at
```

## 🎨 Frontend Integration Points

### Home Page (home.blade.php)
- ✅ Dynamic banner carousel from database
- ✅ Rotation time control
- ✅ Date-based scheduling
- ✅ Click tracking ready

### Cart Page (cart.blade.php)
- ✅ Coupon validation
- ✅ Real-time discount calculation
- ✅ Discount display

### Product Pages
- ✅ Dynamic product loading
- ✅ Stock validation
- ✅ Review display

## 📝 Admin Panel Features

### Dashboard (`/admin`)
- Total products, orders, users, revenue
- Recent orders table
- Quick stats

### Products (`/admin/products`)
- Full CRUD with modal forms
- Image upload preview
- Stock management

### Orders (`/admin/orders`)
- Order list with status
- Update order status
- View order details

### Users (`/admin/users`)
- User list
- View user details
- Block/Unblock users

### Inventory (`/admin/inventory`)
- Stock quantity management
- Low stock alerts

### Pricing (`/admin/pricing`)
- Bulk price updates
- Price history

### Banners (`/admin/banners`)
- Image upload (base64)
- Rotation time control
- Date scheduling
- Display order
- Activate/Deactivate

### Coupons (`/admin/coupons`)
- Coupon code generation
- Discount configuration
- Expiry management
- Toggle active status

### Reviews (`/admin/reviews`)
- Review approval
- Rating display
- Delete reviews

## 🔐 Authentication

### User Roles
- **customer** - Regular users (default)
- **admin** - Full admin access

### Token Storage
- Stored in localStorage as `auth_token`
- Automatically included in API requests
- Cleared on logout

## 🐛 Troubleshooting

### Banners not showing
1. Check if banners are active in admin panel
2. Verify start_date/end_date are valid
3. Check browser console for errors
4. Ensure `/api/banners` endpoint returns data

### Coupon not applying
1. Verify coupon is active
2. Check expiry date
3. Ensure coupon code matches exactly (case-insensitive)
4. Check usage limit not exceeded

### Products not loading
1. Verify products exist in database
2. Check if products are active
3. Ensure stock_quantity > 0

## 📊 Testing Checklist

- [ ] Register new user
- [ ] Login with credentials
- [ ] Create product as admin
- [ ] View product on frontend
- [ ] Add product to cart
- [ ] Create coupon as admin
- [ ] Apply coupon in cart
- [ ] Complete checkout
- [ ] View order in profile
- [ ] Update order status as admin
- [ ] Create banner as admin
- [ ] View banner on home page
- [ ] Submit product review
- [ ] Approve review as admin

## 🚀 Next Steps

1. **Analytics Integration**
   - Track banner clicks/views
   - Coupon usage analytics
   - Sales reports

2. **Email Notifications**
   - Order confirmation
   - Shipping updates
   - Review requests

3. **Payment Gateway**
   - Razorpay integration
   - Payment verification
   - Refund handling

4. **Advanced Features**
   - Wishlist
   - Product recommendations
   - Search & filters
   - Multi-image products

## 📞 Support

For issues or questions:
1. Check feature tester at `/tester.html`
2. Review browser console for errors
3. Check Laravel logs at `storage/logs/laravel.log`
4. Verify database migrations are up to date

---

**Last Updated:** 2024
**Version:** 1.0.0
