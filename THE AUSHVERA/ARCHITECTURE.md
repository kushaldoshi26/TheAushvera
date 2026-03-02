# AUSHVERA System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          AUSHVERA E-COMMERCE SYSTEM                          │
└─────────────────────────────────────────────────────────────────────────────┘

┌───────────────────────────────┐         ┌───────────────────────────────┐
│       ADMIN PANEL             │         │       FRONTEND WEBSITE        │
│    (Laravel Blade Views)      │         │    (Laravel Blade Views)      │
└───────────────────────────────┘         └───────────────────────────────┘
                │                                         │
                │                                         │
                ▼                                         ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                           LARAVEL API LAYER                                │
│                         (routes/api.php)                                   │
└───────────────────────────────────────────────────────────────────────────┘
                │                                         │
                ▼                                         ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                          CONTROLLERS                                       │
│  BannerController │ CouponController │ ProductController │ OrderController │
└───────────────────────────────────────────────────────────────────────────┘
                │                                         │
                ▼                                         ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                        DATABASE (SQLite)                                   │
│  banners │ coupons │ products │ orders │ users │ reviews │ cart_items     │
└───────────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════════════
                        FEATURE CONNECTIONS MAP
═══════════════════════════════════════════════════════════════════════════════

1. BANNER MANAGEMENT
   ┌──────────────────┐                    ┌──────────────────┐
   │  Admin Panel     │                    │  Frontend        │
   │  /admin/banners  │                    │  / (home)        │
   │                  │                    │                  │
   │  • Create        │──┐              ┌──│  • View Carousel │
   │  • Edit          │  │              │  │  • Auto-rotate   │
   │  • Delete        │  │              │  │  • Click links   │
   │  • Set rotation  │  │              │  │                  │
   │  • Schedule      │  │              │  │                  │
   │  • Activate      │  │              │  │                  │
   └──────────────────┘  │              │  └──────────────────┘
                         ▼              ▼
                   ┌──────────────────────────┐
                   │  API: /api/banners       │
                   │  • GET (public)          │
                   │  • POST (admin)          │
                   │  • PUT (admin)           │
                   │  • DELETE (admin)        │
                   └──────────────────────────┘
                              ▼
                   ┌──────────────────────────┐
                   │  Database: banners       │
                   │  • rotation_time         │
                   │  • start_date/end_date   │
                   │  • display_order         │
                   │  • is_active             │
                   └──────────────────────────┘

2. COUPON MANAGEMENT
   ┌──────────────────┐                    ┌──────────────────┐
   │  Admin Panel     │                    │  Frontend        │
   │  /admin/coupons  │                    │  /chart (cart)   │
   │                  │                    │                  │
   │  • Create        │──┐              ┌──│  • Apply code    │
   │  • Edit          │  │              │  │  • See discount  │
   │  • Delete        │  │              │  │  • Calculate     │
   │  • Set discount  │  │              │  │                  │
   │  • Set expiry    │  │              │  │                  │
   │  • Toggle active │  │              │  │                  │
   └──────────────────┘  │              │  └──────────────────┘
                         ▼              ▼
                   ┌──────────────────────────┐
                   │  API: /api/coupons       │
                   │  • validate (public)     │
                   │  • GET (admin)           │
                   │  • POST (admin)          │
                   │  • PUT/toggle (admin)    │
                   │  • DELETE (admin)        │
                   └──────────────────────────┘
                              ▼
                   ┌──────────────────────────┐
                   │  Database: coupons       │
                   │  • code                  │
                   │  • type (%, fixed)       │
                   │  • value                 │
                   │  • valid_until           │
                   │  • is_active             │
                   └──────────────────────────┘

3. PRODUCT MANAGEMENT
   ┌──────────────────┐                    ┌──────────────────┐
   │  Admin Panel     │                    │  Frontend        │
   │  /admin/products │                    │  /product        │
   │                  │                    │                  │
   │  • Create        │──┐              ┌──│  • View details  │
   │  • Edit          │  │              │  │  • See price     │
   │  • Delete        │  │              │  │  • Check stock   │
   │  • Set price     │  │              │  │  • Add to cart   │
   │  • Manage stock  │  │              │  │  • Read reviews  │
   │  • Upload images │  │              │  │                  │
   └──────────────────┘  │              │  └──────────────────┘
                         ▼              ▼
                   ┌──────────────────────────┐
                   │  API: /api/products      │
                   │  • GET (public)          │
                   │  • GET /{id} (public)    │
                   │  • POST (admin)          │
                   │  • PUT (admin)           │
                   │  • DELETE (admin)        │
                   └──────────────────────────┘
                              ▼
                   ┌──────────────────────────┐
                   │  Database: products      │
                   │  • name, description     │
                   │  • price, stock_quantity │
                   │  • images                │
                   │  • is_active             │
                   └──────────────────────────┘

4. ORDER MANAGEMENT
   ┌──────────────────┐                    ┌──────────────────┐
   │  Admin Panel     │                    │  Frontend        │
   │  /admin/orders   │                    │  /profile        │
   │                  │                    │                  │
   │  • View all      │──┐              ┌──│  • Checkout      │
   │  • Update status │  │              │  │  • View orders   │
   │  • View details  │  │              │  │  • Track status  │
   │  • Track payment │  │              │  │                  │
   └──────────────────┘  │              │  └──────────────────┘
                         ▼              ▼
                   ┌──────────────────────────┐
                   │  API: /api/orders        │
                   │  • checkout (auth)       │
                   │  • GET (auth)            │
                   │  • GET /{id} (auth)      │
                   │  • PUT status (admin)    │
                   └──────────────────────────┘
                              ▼
                   ┌──────────────────────────┐
                   │  Database: orders        │
                   │  • user_id               │
                   │  • total_amount          │
                   │  • status                │
                   │  • order_items           │
                   └──────────────────────────┘

5. REVIEW MANAGEMENT
   ┌──────────────────┐                    ┌──────────────────┐
   │  Admin Panel     │                    │  Frontend        │
   │  /admin/reviews  │                    │  /product        │
   │                  │                    │                  │
   │  • View all      │──┐              ┌──│  • Submit review │
   │  • Approve       │  │              │  │  • View reviews  │
   │  • Delete        │  │              │  │  • See ratings   │
   │  • Toggle active │  │              │  │                  │
   └──────────────────┘  │              │  └──────────────────┘
                         ▼              ▼
                   ┌──────────────────────────┐
                   │  API: /api/reviews       │
                   │  • POST (auth)           │
                   │  • GET /products/{id}/   │
                   │    reviews (public)      │
                   │  • PUT toggle (admin)    │
                   │  • DELETE (admin)        │
                   └──────────────────────────┘
                              ▼
                   ┌──────────────────────────┐
                   │  Database: reviews       │
                   │  • product_id, user_id   │
                   │  • rating, comment       │
                   │  • is_approved           │
                   └──────────────────────────┘


═══════════════════════════════════════════════════════════════════════════════
                           AUTHENTICATION FLOW
═══════════════════════════════════════════════════════════════════════════════

┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│   Register   │────────▶│    Login     │────────▶│  Get Token   │
│  /register   │         │   /login     │         │              │
└──────────────┘         └──────────────┘         └──────────────┘
                                                           │
                                                           ▼
                                                  ┌─────────────────┐
                                                  │ Store in        │
                                                  │ localStorage    │
                                                  │ 'auth_token'    │
                                                  └─────────────────┘
                                                           │
                         ┌─────────────────────────────────┴─────────┐
                         ▼                                           ▼
              ┌────────────────────┐                      ┌────────────────────┐
              │  Customer Routes   │                      │   Admin Routes     │
              │  • Cart            │                      │   • Dashboard      │
              │  • Orders          │                      │   • Products       │
              │  • Profile         │                      │   • Orders         │
              │  • Reviews         │                      │   • Users          │
              └────────────────────┘                      │   • Banners        │
                                                          │   • Coupons        │
                                                          │   • Reviews        │
                                                          └────────────────────┘


═══════════════════════════════════════════════════════════════════════════════
                              TESTING TOOLS
═══════════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────────────┐
│                         FEATURE TESTER (tester.html)                         │
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │ Auth Tests   │  │ Banner Tests │  │ Product Tests│  │ Cart Tests   │   │
│  │ • Register   │  │ • Get        │  │ • List       │  │ • Add        │   │
│  │ • Login      │  │ • Create     │  │ • Get by ID  │  │ • View       │   │
│  │ • Get User   │  │              │  │ • Create     │  │ • Count      │   │
│  │ • Logout     │  │              │  │              │  │ • Clear      │   │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │ Coupon Tests │  │ Order Tests  │  │ Review Tests │  │ Admin Tests  │   │
│  │ • Create     │  │ • Checkout   │  │ • Submit     │  │ • Dashboard  │   │
│  │ • Validate   │  │ • List       │  │ • List       │  │ • Users      │   │
│  │ • List       │  │ • Get by ID  │  │              │  │ • Orders     │   │
│  │              │  │              │  │              │  │ • Status     │   │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                                              │
│  Features:                                                                   │
│  • Visual interface with color-coded results                                │
│  • Auth status indicator                                                    │
│  • JSON response display                                                    │
│  • Pre-filled test data                                                     │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                   CLI TEST SCRIPT (test_integration.sh)                      │
│                                                                              │
│  $ ./test_integration.sh                                                     │
│                                                                              │
│  🧪 AUSHVERA Integration Test Suite                                         │
│  ==================================                                          │
│                                                                              │
│  1. Testing Public Endpoints                                                │
│     ✓ Get Products... PASSED (HTTP 200)                                     │
│     ✓ Get Banners... PASSED (HTTP 200)                                      │
│                                                                              │
│  2. Testing Authentication                                                   │
│     ✓ Register User... PASSED (HTTP 201)                                    │
│     ✓ Login User... PASSED (HTTP 200)                                       │
│                                                                              │
│  3. Testing Authenticated Endpoints                                          │
│     ✓ Get Current User... PASSED (HTTP 200)                                 │
│     ✓ Get Cart... PASSED (HTTP 200)                                         │
│                                                                              │
│  Summary: 15 Passed, 0 Failed                                               │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════════════
                            DATA FLOW EXAMPLE
═══════════════════════════════════════════════════════════════════════════════

SCENARIO: Admin creates banner, user sees it on homepage

1. Admin Action:
   ┌─────────────────────────────────────────────────────────────┐
   │ Admin opens /admin/banners                                   │
   │ Clicks "Add Banner"                                          │
   │ Fills form:                                                  │
   │   - Title: "Summer Sale"                                     │
   │   - Image: uploads image (base64)                            │
   │   - Rotation: 8 seconds                                      │
   │   - Start: 2024-06-01                                        │
   │   - End: 2024-08-31                                          │
   │   - Active: Yes                                              │
   │ Clicks "Save"                                                │
   └─────────────────────────────────────────────────────────────┘
                              │
                              ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ POST /api/admin/banners                                      │
   │ Authorization: Bearer {admin_token}                          │
   │ Body: { title, image_url, rotation_time, ... }              │
   └─────────────────────────────────────────────────────────────┘
                              │
                              ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ BannerController::store()                                    │
   │ Validates data                                               │
   │ Inserts into banners table                                   │
   │ Returns success response                                     │
   └─────────────────────────────────────────────────────────────┘
                              │
                              ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ Database: banners table                                      │
   │ id: 1                                                        │
   │ title: "Summer Sale"                                         │
   │ image_url: "data:image/png;base64,..."                       │
   │ rotation_time: 8                                             │
   │ start_date: 2024-06-01                                       │
   │ end_date: 2024-08-31                                         │
   │ is_active: 1                                                 │
   └─────────────────────────────────────────────────────────────┘

2. User Action:
   ┌─────────────────────────────────────────────────────────────┐
   │ User visits homepage (/)                                     │
   │ Page loads home.blade.php                                    │
   │ JavaScript calls loadBanners()                               │
   └─────────────────────────────────────────────────────────────┘
                              │
                              ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ GET /api/banners (no auth required)                          │
   └─────────────────────────────────────────────────────────────┘
                              │
                              ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ BannerController::index()                                    │
   │ Fetches active banners                                       │
   │ Filters by date (start_date <= now <= end_date)             │
   │ Sorts by display_order                                       │
   │ Returns JSON                                                 │
   └─────────────────────────────────────────────────────────────┘
                              │
                              ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ Frontend JavaScript                                          │
   │ Receives banner data                                         │
   │ Creates carousel HTML                                        │
   │ Sets rotation interval to 8 seconds                          │
   │ Displays banner on page                                      │
   └─────────────────────────────────────────────────────────────┘
                              │
                              ▼
   ┌─────────────────────────────────────────────────────────────┐
   │ User sees "Summer Sale" banner                               │
   │ Banner auto-rotates every 8 seconds                          │
   │ Banner visible from June 1 to August 31                      │
   └─────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════════════
                              QUICK REFERENCE
═══════════════════════════════════════════════════════════════════════════════

URLs:
  Frontend:        http://localhost:8000/
  Admin Panel:     http://localhost:8000/admin
  Feature Tester:  http://localhost:8000/tester.html

Admin Pages:
  /admin              Dashboard
  /admin/products     Product management
  /admin/orders       Order management
  /admin/users        User management
  /admin/inventory    Stock management
  /admin/pricing      Price management
  /admin/banners      Banner management
  /admin/coupons      Coupon management
  /admin/reviews      Review management

API Endpoints (Public):
  GET  /api/products
  GET  /api/products/{id}
  GET  /api/products/{id}/reviews
  GET  /api/banners
  POST /api/coupons/validate
  POST /api/register
  POST /api/login

API Endpoints (Authenticated):
  GET  /api/user
  POST /api/logout
  GET  /api/cart
  POST /api/cart/add
  POST /api/checkout
  GET  /api/orders
  POST /api/reviews

API Endpoints (Admin Only):
  GET  /api/admin/dashboard
  POST /api/admin/products
  PUT  /api/admin/orders/{id}/status
  GET  /api/admin/banners
  POST /api/admin/banners
  GET  /api/admin/coupons
  POST /api/admin/coupons

Test Commands:
  ./test_integration.sh          Run automated tests
  php artisan serve              Start Laravel server
  php artisan migrate            Run migrations
```
