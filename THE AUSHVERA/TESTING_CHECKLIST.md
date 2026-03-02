# ✅ AUSHVERA Testing Checklist

## 🚀 Quick Start (5 minutes)

### Step 1: Start Server
```bash
cd backend
php artisan serve
```
- [ ] Server started successfully
- [ ] No errors in console

### Step 2: Open Feature Tester
```
http://localhost:8000/tester.html
```
- [ ] Page loads correctly
- [ ] Auth status shows "Logged Out"

---

## 🧪 Feature Testing

### Authentication Tests
- [ ] Register User - Creates new account
- [ ] Login User - Gets auth token
- [ ] Get User Info - Shows user details
- [ ] Auth status changes to "Logged In"
- [ ] Logout - Clears token

### Banner Tests
- [ ] Get Active Banners - Shows banner list
- [ ] Create Banner (Admin) - Adds new banner
- [ ] Visit homepage - Banner appears in carousel
- [ ] Banner rotates at correct time
- [ ] Banner respects start/end dates

### Coupon Tests
- [ ] Create Coupon (Admin) - Adds SAVE20 coupon
- [ ] Validate Coupon - Returns valid response
- [ ] Get All Coupons - Shows coupon list
- [ ] Toggle coupon active/inactive
- [ ] Apply coupon in cart - Discount works

### Product Tests
- [ ] Get All Products - Shows product list
- [ ] Get Product by ID - Shows single product
- [ ] Create Product (Admin) - Adds new product
- [ ] Product appears on frontend
- [ ] Price loads from database
- [ ] Stock validation works

### Cart Tests
- [ ] Add to Cart - Adds product
- [ ] Get Cart - Shows cart items
- [ ] Get Cart Count - Shows correct count
- [ ] Update quantity - Changes amount
- [ ] Remove item - Deletes from cart
- [ ] Clear Cart - Empties cart

### Order Tests
- [ ] Checkout - Creates order
- [ ] Get My Orders - Shows order list
- [ ] Get Order by ID - Shows order details
- [ ] Admin can view all orders
- [ ] Admin can update order status

### Review Tests
- [ ] Submit Review - Adds review
- [ ] Get Product Reviews - Shows reviews
- [ ] Admin can view all reviews
- [ ] Admin can approve/reject
- [ ] Admin can delete reviews

---

## 🎨 Visual Testing (Admin Panel)

### Dashboard (`/admin`)
- [ ] Stats cards show correct numbers
- [ ] Recent orders table displays
- [ ] No console errors

### Products (`/admin/products`)
- [ ] Product list loads
- [ ] Can create new product
- [ ] Can edit existing product
- [ ] Can delete product
- [ ] Image upload works
- [ ] Stock updates correctly

### Orders (`/admin/orders`)
- [ ] Order list loads
- [ ] Can view order details
- [ ] Can update order status
- [ ] Status changes reflect immediately

### Users (`/admin/users`)
- [ ] User list loads
- [ ] Can view user details
- [ ] Can block/unblock users

### Banners (`/admin/banners`)
- [ ] Banner list loads
- [ ] Can create new banner
- [ ] Can edit existing banner
- [ ] Can delete banner
- [ ] Image upload works
- [ ] Rotation time saves correctly
- [ ] Start/end dates work
- [ ] Active/inactive toggle works

### Coupons (`/admin/coupons`)
- [ ] Coupon list loads
- [ ] Can create new coupon
- [ ] Can set percentage discount
- [ ] Can set fixed discount
- [ ] Can set expiry date
- [ ] Active/inactive toggle works
- [ ] Can delete coupon

### Reviews (`/admin/reviews`)
- [ ] Review list loads
- [ ] Can approve reviews
- [ ] Can reject reviews
- [ ] Can delete reviews

---

## 🌐 Frontend Testing

### Home Page (`/`)
- [ ] Page loads correctly
- [ ] Banner carousel displays
- [ ] Banners rotate automatically
- [ ] Rotation time is correct
- [ ] Product showcase loads
- [ ] Navigation works

### Product Page (`/product`)
- [ ] Product details load from database
- [ ] Price displays correctly
- [ ] Images load
- [ ] Can add to cart
- [ ] Reviews display
- [ ] Can submit review (when logged in)

### Cart Page (`/chart`)
- [ ] Cart items display
- [ ] Quantities can be updated
- [ ] Items can be removed
- [ ] Coupon input field exists
- [ ] Can apply coupon code
- [ ] Discount calculates correctly
- [ ] Total updates with discount
- [ ] Can proceed to checkout

### Profile Page (`/profile`)
- [ ] Login form works
- [ ] Register form works
- [ ] Order history displays
- [ ] Order details show correctly
- [ ] Can logout

---

## 🔗 Integration Testing

### Banner Integration
- [ ] Create banner in admin
- [ ] Banner appears on homepage within 5 seconds
- [ ] Banner rotates at specified time
- [ ] Deactivating banner removes from homepage
- [ ] Scheduled banners appear/disappear correctly

### Coupon Integration
- [ ] Create coupon in admin
- [ ] Coupon validates in cart
- [ ] Percentage discount calculates correctly
- [ ] Fixed discount calculates correctly
- [ ] Expired coupons are rejected
- [ ] Inactive coupons are rejected

### Product Integration
- [ ] Create product in admin
- [ ] Product appears on frontend
- [ ] Price matches admin setting
- [ ] Stock quantity is accurate
- [ ] Out of stock products handled correctly

### Order Integration
- [ ] Place order on frontend
- [ ] Order appears in admin panel
- [ ] Update status in admin
- [ ] Status updates on frontend
- [ ] Order details match

### Review Integration
- [ ] Submit review on frontend
- [ ] Review appears in admin (pending)
- [ ] Approve review in admin
- [ ] Review appears on product page
- [ ] Rating aggregation is correct

---

## 🤖 Automated Testing

### Run Test Script
```bash
cd backend
./test_integration.sh
```

Expected Results:
- [ ] All public endpoint tests pass
- [ ] Authentication tests pass
- [ ] Authenticated endpoint tests pass
- [ ] Cart operation tests pass
- [ ] Coupon validation tests pass
- [ ] Review operation tests pass
- [ ] Checkout tests pass
- [ ] Summary shows 0 failures

---

## 🐛 Error Checking

### Browser Console
- [ ] No JavaScript errors on homepage
- [ ] No JavaScript errors on product page
- [ ] No JavaScript errors on cart page
- [ ] No JavaScript errors in admin panel
- [ ] No 404 errors for assets
- [ ] No API errors (500, 404)

### Laravel Logs
```bash
tail -f backend/storage/logs/laravel.log
```
- [ ] No PHP errors
- [ ] No database errors
- [ ] No authentication errors

### Network Tab
- [ ] All API calls return 200/201
- [ ] No failed requests
- [ ] Response times are reasonable

---

## 📊 Data Verification

### Database Check
```bash
cd backend
php artisan tinker
```

Check banners:
```php
DB::table('banners')->get();
```
- [ ] Banners exist
- [ ] rotation_time field populated
- [ ] start_date/end_date fields work

Check coupons:
```php
DB::table('coupons')->get();
```
- [ ] Coupons exist
- [ ] type field is correct (percentage/fixed)
- [ ] value field is correct
- [ ] is_active field works

Check products:
```php
DB::table('products')->get();
```
- [ ] Products exist
- [ ] Prices are correct
- [ ] Stock quantities are accurate

---

## 🎯 Performance Testing

### Page Load Times
- [ ] Homepage loads in < 2 seconds
- [ ] Product page loads in < 2 seconds
- [ ] Admin panel loads in < 2 seconds
- [ ] Cart page loads in < 1 second

### API Response Times
- [ ] GET /api/products < 500ms
- [ ] GET /api/banners < 500ms
- [ ] POST /api/cart/add < 500ms
- [ ] POST /api/checkout < 1000ms

---

## 🔐 Security Testing

### Authentication
- [ ] Cannot access admin without login
- [ ] Cannot access admin as regular user
- [ ] Token expires correctly
- [ ] Logout clears token

### Authorization
- [ ] Regular users cannot create products
- [ ] Regular users cannot update orders
- [ ] Regular users cannot delete reviews
- [ ] Admin can access all features

---

## ✅ Final Verification

### All Systems Go
- [ ] All feature tests pass
- [ ] All visual tests pass
- [ ] All integration tests pass
- [ ] All automated tests pass
- [ ] No errors in console
- [ ] No errors in logs
- [ ] Performance is acceptable
- [ ] Security is verified

---

## 🎊 Sign Off

Date: _______________

Tester: _______________

Status: 
- [ ] ✅ All tests passed - Ready for production
- [ ] ⚠️ Some tests failed - Needs fixes
- [ ] ❌ Major issues found - Not ready

Notes:
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________

---

## 📞 If Tests Fail

1. **Check server is running**
   ```bash
   php artisan serve
   ```

2. **Check database migrations**
   ```bash
   php artisan migrate:status
   ```

3. **Clear cache**
   ```bash
   php artisan cache:clear
   php artisan config:clear
   ```

4. **Check Laravel logs**
   ```bash
   tail -f storage/logs/laravel.log
   ```

5. **Check browser console**
   - Press F12
   - Look for red errors
   - Check Network tab

6. **Re-run specific test**
   - Use feature tester for individual tests
   - Check exact error message
   - Verify API endpoint exists

---

**Happy Testing! 🚀**
