# TrendVault — Complete Features & Functions Reference

---

## FILE STRUCTURE

```
e-commerce/
├── index.html          — Main homepage
├── style.css           — Global styles
├── script.js           — Main frontend logic
├── product.html        — Product detail page
├── checkout.html       — Checkout page
├── checkout.css        — Checkout styles
├── checkout.js         — Checkout logic
├── orders.html         — Order history page
├── track.html          — Order tracking page
├── return.html         — Return/Refund page
├── login.html          — Admin login page
├── admin.html          — Admin panel
├── admin.js            — Admin panel logic
├── logo.svg            — TrendVault logo
└── backend/
    ├── server.js           — Express server entry
    ├── .env                — Environment variables
    ├── package.json        — Node dependencies
    ├── seed-admin.js       — Create admin user script
    ├── models/
    │   ├── User.js         — User schema
    │   ├── Product.js      — Product schema
    │   ├── Order.js        — Order schema
    │   └── Cart.js         — Cart schema
    ├── routes/
    │   ├── auth.js         — Login/register/me routes
    │   ├── products.js     — Product CRUD routes
    │   ├── orders.js       — Order routes
    │   └── cart.js         — Cart routes
    └── middleware/
        ├── auth.js         — JWT verify middleware
        └── upload.js       — Multer image upload
```

---

## 1. index.html — Homepage

### Sections:
| Section | Description |
|---|---|
| Top Bar | Free delivery notice + phone number |
| Header | Logo, search bar, notification bell, cart button, wishlist button |
| Category Nav | All / Men / Women / Kids filter links |
| Hero Banner | Admin-managed sale banner (tag, discount %, subtitle) |
| Ads Banner | Auto-sliding promotional ads (admin managed) |
| Flash Sale | Products with discount >= 33%, countdown timer |
| Products Grid | All products with filter, sort, search |
| Features Strip | Free delivery, easy returns, secure payment, 24/7 support |
| Recently Viewed | Last 8 viewed products (localStorage) |
| Bottom Nav | Home, Categories, Cart, Account |

### Full Pages (slide-in panels):
| Panel | Trigger |
|---|---|
| Categories | Bottom nav "Categories" |
| Account | Bottom nav "Account" |
| Cart | Bottom nav "Cart" or cart button |
| Wishlist | Wishlist button in header |
| Notifications | Bell icon in header |

---

## 2. script.js — Main Frontend Logic

### Product Functions:
| Function | Description | Used In |
|---|---|---|
| `renderProducts(filter)` | Renders product cards with filter/search/sort | index.html |
| `filterProducts(cat)` | Filter by men/women/kids/all | index.html |
| `searchProducts()` | Live search by product name | index.html |
| `sortProducts(val)` | Sort by price/rating/newest | index.html |
| `renderFlash()` | Renders flash sale section | index.html |
| `starsHTML(rating)` | Returns star icons HTML | index.html, product.html |
| `openProductDetail(id)` | Redirects to product.html?id=X | index.html |
| `loadFromBackend()` | Fetches products from API, replaces local data | index.html |

### Cart Functions:
| Function | Description | Used In |
|---|---|---|
| `addToCart(id)` | Add product to cart array | index.html |
| `removeFromCart(key)` | Remove item by cartKey | index.html |
| `changeCartQty(key, val)` | Increase/decrease cart item qty | index.html |
| `updateCart()` | Re-renders cart UI + updates badge counts | index.html |
| `toggleCart()` | Open/close cart full page | index.html |
| `goToCheckout()` | Save cart to localStorage, go to checkout.html | index.html |

### Wishlist Functions:
| Function | Description | Used In |
|---|---|---|
| `toggleWishlistItem(id)` | Add/remove from wishlist | index.html, product.html |
| `isWishlisted(id)` | Returns true/false | index.html |
| `updateWishlistBadge()` | Updates heart button count | index.html |
| `openWishlist()` | Opens wishlist panel | index.html |
| `closeWishlist()` | Closes wishlist panel | index.html |
| `renderWishlist()` | Renders wishlist items | index.html |
| `showWishToast(msg)` | Shows bottom toast message | index.html |

### Recently Viewed:
| Function | Description | Used In |
|---|---|---|
| `addToRecentlyViewed(product)` | Saves to localStorage `tv_recent` (max 8) | script.js |
| `renderRecentlyViewed()` | Shows recently viewed section | index.html |

### Notifications:
| Function | Description | Used In |
|---|---|---|
| `loadNotifications()` | Fetches order status from backend for saved order IDs | index.html |
| `addNotif(n)` | Adds notification to list | script.js |
| `updateNotifBadge()` | Updates bell badge count | index.html |
| `toggleNotifPanel()` | Open/close notification panel | index.html |
| `renderNotifPanel()` | Renders notification list | index.html |

### Ads Banner:
| Function | Description | Used In |
|---|---|---|
| `renderAds()` | Renders sliding ads from localStorage `tv_ads` | index.html |
| `goToAd(index)` | Jump to specific ad slide | index.html |
| `startAdsTimer(total)` | Auto-slide every 4 seconds | index.html |
| `adsClick(link)` | Handle ad button click (scroll or redirect) | index.html |

### Hero Banner:
| Function | Description | Used In |
|---|---|---|
| `loadHeroBanner()` | Loads sale data from `tv_sale` localStorage | index.html |

### Navigation:
| Function | Description | Used In |
|---|---|---|
| `bottomNav(tab)` | Handles bottom nav tab switching | index.html |
| `closeDrawer()` | Closes categories panel | index.html |
| `closeAccDrawer()` | Closes account panel | index.html |
| `selectCat(cat)` | Select category from panel + scroll | index.html |

### Other:
| Function | Description | Used In |
|---|---|---|
| `startCountdown()` | 2-hour flash sale countdown timer | index.html |
| `updatePriceFilter(val)` | Price range filter | index.html |
| `filterByRating(val)` | Rating filter | index.html |

---

## 3. product.html — Product Detail Page

### Features:
- Loads product by `?id=` URL param
- Tries backend API first, falls back to local products
- Image display with icon fallback
- Badge + discount % display
- Star rating display
- Size selector (only shown if admin set sizes)
- Quantity +/- selector
- Wishlist toggle (heart button)
- Add to Cart → saves to `tv_cart` localStorage
- Buy Now → add to cart + redirect to checkout
- Share on WhatsApp button
- Copy Link button
- Customer Reviews section (submit + display)
- "You May Also Like" horizontal scroll (same category)
- Delivery/return/security info strip

### Functions (inline script):
| Function | Description |
|---|---|
| `loadProduct()` | Fetch from backend or local, then renderProduct() |
| `renderProduct()` | Fill all product detail fields in DOM |
| `selectSize(btn, size)` | Highlight selected size button |
| `changeQty(val)` | +/- quantity |
| `showToast(msg)` | Bottom toast notification |
| `isWishlisted()` | Check localStorage wishlist |
| `updateWishBtn()` | Update heart icon state |
| `toggleWish()` | Add/remove from wishlist |
| `addToCart()` | Add to localStorage cart |
| `buyNow()` | addToCart + go to checkout |
| `shareWhatsApp()` | Open WhatsApp share link |
| `copyLink()` | Copy page URL to clipboard |
| `setReviewStar(n)` | Set star rating for review form |
| `hoverStar(n)` | Hover effect on stars |
| `resetStarHover()` | Reset star hover |
| `submitReview()` | Save review to `tv_reviews_${productId}` |
| `renderReviews()` | Display reviews from localStorage |
| `renderAlsoLike()` | Show same-category products |

---

## 4. checkout.html + checkout.js — Checkout

### 3-Step Flow:
| Step | Content |
|---|---|
| Step 1 | Delivery address (name, phone, email, street, city, province, notes) |
| Step 2 | Payment method selection |
| Step 3 | Order review + place order |

### Payment Methods:
| Method | Details |
|---|---|
| Cash on Delivery | Default |
| Easypaisa | Deep link to app + transaction ID field |
| JazzCash | Deep link to app + transaction ID field |
| Credit/Debit Card | Card number (Luhn validated), expiry, CVV, name |

### Functions:
| Function | Description |
|---|---|
| `renderSummary()` | Show cart items + subtotal/delivery/discount/total |
| `goToStep(step)` | Navigate between steps with validation |
| `validateStep1()` | Check address fields + phone format |
| `validateStep2()` | Check payment details |
| `luhnCheck(num)` | Luhn algorithm card number validation |
| `formatCard(input)` | Format card number with spaces + live Luhn feedback |
| `formatExpiry(input)` | Format MM/YY expiry |
| `selectPayment(method)` | Show/hide payment detail sections |
| `openPaymentApp(method)` | Deep link to Easypaisa/JazzCash app |
| `buildReview()` | Build step 3 review summary |
| `applyCoupon()` | Validate coupon from `tv_coupons` localStorage |
| `placeOrder()` | POST order to backend API with all data |
| `showSuccess(orderId)` | Show success modal with tracking ID |
| `copyTrackingId()` | Copy tracking ID to clipboard |

### Order Data Sent to Backend:
```js
{
  address: { name, phone, email, street, city, province, notes },
  payment: { method },
  items: [...cart],
  subtotal, delivery, discount, couponCode, total,
  transactionId, cardLast4
}
```

---

## 5. track.html — Order Tracking

### Features:
- Input field for tracking ID
- GET `/api/orders/track/:id` — no auth required
- Shows order status with progress steps:
  `Placed → Confirmed → Processing → Shipped → Delivered`
- Shows order items, address, payment method
- Cancelled status handled separately

---

## 6. orders.html — Order History

### Features:
- Reads order IDs from `tv_order_ids` localStorage
- Fetches each order from backend
- Shows order list with status badges
- Link to track each order

---

## 7. return.html — Return / Refund

### Features:
- Form fields: Order ID, full name, phone, reason (dropdown), description, refund method, account number
- Saves to `tv_returns` localStorage with unique `reqId`
- Admin can view and approve/reject from admin panel

---

## 8. login.html — Admin Login

### Features:
- Email + password form
- POST `/api/auth/login`
- Checks `user.role === 'admin'`
- Saves `tv_token` + `tv_user` to localStorage
- Redirects to admin.html on success
- Show/hide password toggle
- Auto-redirect if already logged in as admin

---

## 9. admin.html + admin.js — Admin Panel

### Panels:
| Panel | nav item |
|---|---|
| Dashboard | `showPanel('dashboard')` |
| Products | `showPanel('products')` |
| Orders | `showPanel('orders')` |
| Users | `showPanel('users')` |
| Ads | `showPanel('ads')` |
| Sale | `showPanel('sale')` |
| Returns | `showPanel('returns')` |
| Coupons | `showPanel('coupons')` |

### Dashboard Stats (12 cards):
| Stat | Source |
|---|---|
| Total Orders | orders.length |
| Products | products.length |
| Registered Users | users.length |
| Total Revenue | sum of all order totals |
| Today's Orders | orders where createdAt = today |
| Delivered | status === 'delivered' |
| Pending | placed/confirmed/processing/shipped |
| Cancelled | status === 'cancelled' |
| Completed Sales (Rs.) | delivered orders revenue |
| Pending Purchases (Rs.) | pending orders revenue |
| Unique Buyers | distinct phone numbers |
| Repeat Customers | phones with 2+ orders |

### Dashboard Charts:
| Chart | Type | Data |
|---|---|---|
| Revenue (Last 7 Days) | Bar chart | Daily revenue from orders |
| Sale vs Purchase | Donut chart | Delivered / Pending / Cancelled revenue |
| Revenue by Category | Bar chart | Men / Women / Kids revenue breakdown from order items |

### Products Panel:
| Function | Description |
|---|---|
| `loadProducts()` | GET /api/products |
| `renderProductsTable(products)` | Render table rows |
| `searchProducts(val)` | Filter by name |
| `openProductModal(product)` | Open add/edit modal |
| `saveProduct(e)` | POST or PUT with FormData (images) |
| `editProduct(id)` | Load product into modal |
| `deleteProduct(id)` | DELETE /api/products/:id |
| `previewImages(input)` | Show image previews in modal |

### Orders Panel:
| Function | Description |
|---|---|
| `loadOrders()` | GET /api/orders (auth required) |
| `renderOrdersTable(orders)` | Render orders with status dropdown |
| `filterOrders()` | Filter by search/status/date |
| `updateOrderStatus(id, status)` | PUT /api/orders/:id/status |
| `exportOrdersCSV()` | Download orders as CSV file |

### Users Panel:
| Function | Description |
|---|---|
| `loadUsers()` | GET /api/users (auth required) |

### Ads Panel:
| Function | Description |
|---|---|
| `loadAds()` | Render ads from `tv_ads` localStorage |
| `openAdModal(ad)` | Open add/edit ad modal |
| `saveAd()` | Save ad to localStorage |
| `editAd(id)` | Load ad into modal |
| `deleteAd(id)` | Remove from localStorage |

### Sale Panel:
| Function | Description |
|---|---|
| `loadSalePanel()` | Load current sale from `tv_sale` localStorage |
| `previewSale()` | Live preview of banner |
| `saveSale()` | Save to `tv_sale` localStorage |

### Returns Panel:
| Function | Description |
|---|---|
| `loadReturns()` | Read from `tv_returns` localStorage |
| `updateReturn(index, status)` | Approve/reject return request |

### Coupons Panel:
| Function | Description |
|---|---|
| `loadCoupons()` | Read from `tv_coupons` localStorage, render table |
| `openCouponModal(coupon)` | Open add/edit coupon modal |
| `saveCoupon()` | Validate + save coupon to localStorage |
| `editCoupon(code)` | Load coupon into modal |
| `deleteCoupon(code)` | Remove coupon from localStorage |

### Category Revenue Chart:
| Function | Description |
|---|---|
| `buildCategoryChart(orders)` | Bar chart — Men/Women/Kids revenue from order items |

---

## 10. Backend — Node.js + Express + MongoDB

### server.js Routes:
| Route | File |
|---|---|
| `/api/auth` | routes/auth.js |
| `/api/products` | routes/products.js |
| `/api/orders` | routes/orders.js |
| `/api/users` | routes/users.js (in server) |
| `/api/cart` | routes/cart.js |
| `/uploads` | Static image files |

### Auth Routes (routes/auth.js):
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT token |
| GET | `/api/auth/me` | Get current user (auth required) |

### Product Routes (routes/products.js):
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/products` | No | Get all products |
| GET | `/api/products/:id` | No | Get single product |
| POST | `/api/products` | Admin | Add product (with image upload) |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |

### Order Routes (routes/orders.js):
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/orders` | Optional | Place new order |
| GET | `/api/orders` | Admin | Get all orders |
| GET | `/api/orders/track/:orderId` | No | Track order by ID |
| PUT | `/api/orders/:id/status` | Admin | Update order status |

### Cart Routes (routes/cart.js):
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/cart` | User | Get user cart |
| POST | `/api/cart` | User | Add to cart |
| DELETE | `/api/cart/:id` | User | Remove from cart |

---

## 11. localStorage Keys Used

| Key | Content | Used By |
|---|---|---|
| `tv_cart` | Cart items array | checkout.js, product.html |
| `tv_wishlist` | Wishlist products array | script.js, product.html |
| `tv_recent` | Recently viewed products (max 8) | script.js |
| `tv_order_ids` | Array of placed order IDs | checkout.js, orders.html |
| `tv_notifs` | Notifications list | script.js |
| `tv_notif_seen` | Seen notification keys | script.js |
| `tv_ads` | Admin-managed ads array | script.js, admin.js |
| `tv_sale` | Hero banner sale config | script.js, admin.js |
| `tv_coupons` | Coupon codes array | checkout.js, admin.js |
| `tv_returns` | Return requests array | return.html, admin.js |
| `tv_token` | JWT auth token | admin.js, login.html |
| `tv_user` | Logged in user object | admin.js |
| `tv_reviews_${id}` | Product reviews per product | product.html |

---

## 12. Coupon Object Structure

```js
{
  code: "SAVE20",
  type: "percent",   // "percent" or "flat"
  value: 20,         // 20% off or Rs. 20 off
  active: true
}
```

---

## 13. Order Object Structure (MongoDB)

```js
{
  orderId: "TV-XXXXXX",       // auto-generated
  address: {
    name, phone, email,
    street, city, province, notes
  },
  payment: {
    method,                   // cod / easypaisa / jazzcash / card
    transactionId,
    cardLast4
  },
  items: [
    { name, price, qty, size, image, ... }
  ],
  subtotal, delivery, discount, couponCode, total,
  status: "placed",           // placed/confirmed/processing/shipped/delivered/cancelled
  createdAt
}
```

---

## 14. Product Object Structure (MongoDB)

```js
{
  name, description, category,   // men / women / kids
  price, oldPrice, discount,
  badge,                         // New / Sale / Hot / Trending / Premium
  stock,
  sizes: ["S","M","L","XL"],
  images: ["/uploads/img.jpg"],
  rating, reviews
}
```

---

## 15. Payment Flow

```
User selects payment method
  ├── COD → just place order
  ├── Easypaisa/JazzCash
  │     → deep link opens app
  │     → user pays Rs. X to 03091452442
  │     → enters transaction ID
  │     → order placed with txn ID
  └── Card
        → Luhn validation
        → expiry check
        → CVV check
        → order placed with last 4 digits
```

---

## 16. Stock Management

- When order is placed → backend auto-decreases stock for each item
- Admin panel shows low stock alert (stock < 5) on dashboard
- Out of stock shown in products table

---

## 17. Admin Security

- All admin routes require `Authorization: Bearer <token>` header
- On admin.html load → GET `/api/auth/me` to verify token + role
- If not admin → redirect to login.html
- Logout clears `tv_token` + `tv_user`
