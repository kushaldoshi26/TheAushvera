# 🚀 AUSHVERA Quick Start Guide

## ⚡ 5-Minute Setup & Test

### Step 1: Start Server (30 seconds)
```bash
cd backend
php artisan serve
```
Server will start at: `http://localhost:8000`

### Step 2: Open Feature Tester (10 seconds)
Open browser and go to:
```
http://localhost:8000/tester.html
```

### Step 3: Test Everything (4 minutes)

#### A. Authentication (30 seconds)
1. Click **"Register User"** button
2. Click **"Login User"** button
3. See green checkmarks ✓
4. Notice "Auth Status: Logged In" in top-right

#### B. Test Banners (1 minute)
1. Click **"Get Active Banners"** - See existing banners
2. Click **"Create Banner (Admin)"** - Add new banner
3. Open new tab: `http://localhost:8000/`
4. See your banner in the carousel!

#### C. Test Coupons (1 minute)
1. Click **"Create Coupon (Admin)"** - Creates SAVE20 coupon
2. Click **"Validate Coupon"** - Verifies it works
3. Open: `http://localhost:8000/product`
4. Add product to cart
5. Go to cart, enter "SAVE20", click Apply
6. See 20% discount! 🎉

#### D. Test Products (1 minute)
1. Click **"Get All Products"** - See product list
2. Click **"Create Product (Admin)"** - Add test product
3. Open: `http://localhost:8000/product?id=1`
4. See product details loaded from database

#### E. Test Cart & Orders (30 seconds)
1. Click **"Add to Cart"** - Adds product
2. Click **"Get Cart"** - View cart contents
3. Click **"Checkout"** - Creates order
4. Click **"Get My Orders"** - See order history

---

## 🎯 Visual Testing (No Code)

### Test 1: Banner Management
```
1. Go to: http://localhost:8000/admin/banners
2. Click "+ Add Banner"
3. Fill form:
   - Title: "Test Banner"
   - Image URL: https://via.placeholder.com/1200x400
   - Rotation Time: 3 seconds
   - Active: ✓
4. Click "Save Banner"
5. Go to: http://localhost:8000/
6. See banner in carousel rotating every 3 seconds!
```

### Test 2: Coupon System
```
1. Go to: http://localhost:8000/admin/coupons
2. Click "+ Add Coupon"
3. Fill form:
   - Code: WELCOME10
   - Type: Percentage
   - Value: 10
4. Click "Save"
5. Go to: http://localhost:8000/product
6. Add product to cart
7. Go to cart
8. Enter "WELCOME10" and click Apply
9. See 10% discount applied!
```

### Test 3: Product Management
```
1. Go to: http://localhost:8000/admin/products
2. Click "+ Add Product"
3. Fill form:
   - Name: "Test Product"
   - Price: 999
   - Stock: 50
4. Click "Save Product"
5. Go to: http://localhost:8000/product?id={new_id}
6. See your product with correct price!
```

---

## 🧪 Automated Testing

### Run All Tests
```bash
cd backend
./test_integration.sh
```

Expected output:
```
🧪 AUSHVERA Integration Test Suite
==================================

1. Testing Public Endpoints
✓ Get Products... PASSED (HTTP 200)
✓ Get Banners... PASSED (HTTP 200)

2. Testing Authentication
✓ Register User... PASSED (HTTP 201)
✓ Login User... PASSED (HTTP 200)

...

Summary: 15 Passed, 0 Failed
✓ All tests passed!
```

---

## 📊 Admin Panel Tour

### Dashboard (`/admin`)
- See total products, orders, users, revenue
- View recent orders
- Quick stats overview

### Products (`/admin/products`)
- Create/Edit/Delete products
- Upload images
- Manage stock and pricing
- Activate/Deactivate

### Orders (`/admin/orders`)
- View all orders
- Update order status (pending → processing → shipped → delivered)
- View order details
- Track payments

### Users (`/admin/users`)
- View all registered users
- See user details
- Block/Unblock users

### Banners (`/admin/banners`)
- Create carousel banners
- Set rotation time (1-60 seconds)
- Schedule with start/end dates
- Set display order
- Activate/Deactivate

### Coupons (`/admin/coupons`)
- Create discount codes
- Set percentage or fixed amount
- Set expiry dates
- Toggle active status

### Reviews (`/admin/reviews`)
- View all product reviews
- Approve/Reject reviews
- Delete inappropriate reviews

---

## 🔍 Verification Checklist

After testing, verify these work:

- [ ] Can register and login
- [ ] Can create banner in admin
- [ ] Banner appears on homepage
- [ ] Banner rotates at correct time
- [ ] Can create coupon in admin
- [ ] Coupon applies discount in cart
- [ ] Can create product in admin
- [ ] Product shows on frontend
- [ ] Can add product to cart
- [ ] Can complete checkout
- [ ] Can view orders in profile
- [ ] Admin can update order status
- [ ] Can submit product review
- [ ] Review appears on product page

---

## 🐛 Troubleshooting

### Banners not showing?
1. Check if banner is active in `/admin/banners`
2. Verify start_date/end_date are valid
3. Open browser console (F12) and check for errors
4. Test API directly: `http://localhost:8000/api/banners`

### Coupon not working?
1. Verify coupon is active in `/admin/coupons`
2. Check expiry date hasn't passed
3. Ensure code matches exactly (case-insensitive)
4. Test validation: Use feature tester

### Products not loading?
1. Check if products exist: `/admin/products`
2. Verify products are active
3. Check stock_quantity > 0
4. Test API: `http://localhost:8000/api/products`

### Can't login to admin?
1. Register a new user
2. Manually set role to 'admin' in database:
   ```bash
   php artisan tinker
   $user = User::where('email', 'your@email.com')->first();
   $user->role = 'admin';
   $user->save();
   ```
3. Login again

---

## 📁 Important Files

### Frontend Pages
- `/` - Home page (with banner carousel)
- `/product` - Product detail page
- `/chart` - Shopping cart (with coupon input)
- `/profile` - User profile & orders

### Admin Pages
- `/admin` - Dashboard
- `/admin/banners` - Banner management
- `/admin/coupons` - Coupon management
- `/admin/products` - Product management
- `/admin/orders` - Order management

### Testing Tools
- `/tester.html` - Visual API tester
- `test_integration.sh` - Automated test script

### Documentation
- `INTEGRATION_COMPLETE.md` - Full integration summary
- `INTEGRATION_GUIDE.md` - Detailed guide
- `ARCHITECTURE.md` - System architecture diagram

---

## 🎊 Success Indicators

You'll know everything is working when:

1. ✅ Feature tester shows all green checkmarks
2. ✅ Banners rotate on homepage
3. ✅ Coupons apply discount in cart
4. ✅ Products load from database
5. ✅ Orders complete successfully
6. ✅ Admin panel shows real data
7. ✅ Reviews appear on product pages

---

## 🚀 Next Steps

Once basic testing is complete:

1. **Add Real Data**
   - Upload actual product images
   - Create real banners
   - Set up actual coupons

2. **Customize**
   - Update product descriptions
   - Adjust banner rotation times
   - Configure coupon rules

3. **Deploy**
   - Set up production database
   - Configure environment variables
   - Deploy to server

---

## 💡 Pro Tips

1. **Use Feature Tester First**
   - Fastest way to verify all APIs work
   - See exact request/response data
   - Test without clicking through UI

2. **Check Browser Console**
   - Press F12 to open developer tools
   - Look for red errors
   - Check Network tab for API calls

3. **Test in Order**
   - Auth → Products → Cart → Checkout
   - Banners → Coupons → Orders
   - Don't skip authentication

4. **Use Test Script**
   - Run `./test_integration.sh` regularly
   - Catches issues early
   - Verifies all endpoints

---

## 📞 Need Help?

1. Check browser console for errors
2. Review Laravel logs: `storage/logs/laravel.log`
3. Test API with feature tester
4. Verify database has data
5. Check all migrations ran: `php artisan migrate:status`

---

**Ready to test? Start with the Feature Tester!**

```
http://localhost:8000/tester.html
```

🎉 Happy Testing!
