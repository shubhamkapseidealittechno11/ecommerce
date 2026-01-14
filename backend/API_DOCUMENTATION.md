# E-Commerce Backend API Documentation

## Base URL
```
http://localhost:5000/api
```

---

## 📦 **1. CATEGORY MANAGEMENT**

### Create Category
- **POST** `/categories`
- **Body:**
  ```json
  {
    "name": "Electronics",
    "description": "Electronic items and gadgets"
  }
  ```

### Get All Categories
- **GET** `/categories`
- Returns all categories with their products

### Get Category by ID
- **GET** `/categories/:id`
- Returns specific category with all products

### Update Category
- **PUT** `/categories/:id`
- **Body:**
  ```json
  {
    "name": "Updated Electronics",
    "description": "Updated description"
  }
  ```

### Delete Category
- **DELETE** `/categories/:id`
- Note: Cannot delete category with existing products

---

## 🛍️ **2. PRODUCT MANAGEMENT**

### Create Product
- **POST** `/products`
- **Content-Type:** `multipart/form-data`
- **Body:**
  ```
  name: "iPhone 15"
  description: "Latest iPhone model"
  price: 999.99
  stock: 50
  categoryId: 1
  sellerId: 1
  image: [file upload]
  ```

### Get All Products
- **GET** `/products`
- **Query Parameters:**
  - `categoryId` - Filter by category
  - `sellerId` - Filter by seller
  - `minPrice` - Minimum price filter
  - `maxPrice` - Maximum price filter

### Get Product by ID
- **GET** `/products/:id`
- Returns product with category and seller details

### Get Products by Category
- **GET** `/products/category/:categoryId`
- Returns all products in a specific category

### Update Product
- **PUT** `/products/:id`
- **Content-Type:** `multipart/form-data`
- **Body:**
  ```
  name: "Updated iPhone 15"
  price: 899.99
  stock: 45
  image: [optional file upload]
  ```

### Delete Product
- **DELETE** `/products/:id`

---

## 📝 **3. ORDER MANAGEMENT**

### Create Order
- **POST** `/orders`
- **Body:**
  ```json
  {
    "customerId": 1,
    "sellerId": 1,
    "shippingAddress": "123 Main St, City, Country",
    "items": [
      {
        "productId": 1,
        "quantity": 2
      },
      {
        "productId": 2,
        "quantity": 1
      }
    ]
  }
  ```

### Get All Orders
- **GET** `/orders`
- **Query Parameters:**
  - `sellerId` - Filter by seller
  - `customerId` - Filter by customer
  - `status` - Filter by status (pending, confirmed, processing, shipped, delivered, cancelled)

### Get Order by ID
- **GET** `/orders/:id`
- Returns order with customer, seller, and all order items

### Update Order Status
- **PUT** `/orders/:id/status`
- **Body:**
  ```json
  {
    "status": "shipped"
  }
  ```
- **Valid Statuses:** pending, confirmed, processing, shipped, delivered, cancelled

### Get Seller Orders
- **GET** `/orders/seller/:sellerId`
- Returns all orders for a specific seller

---

## 📊 **4. DASHBOARD STATISTICS**

### Get Overall Dashboard Stats
- **GET** `/dashboard/stats`
- **Returns:**
  ```json
  {
    "stats": {
      "totalProducts": 150,
      "totalCategories": 10,
      "totalOrders": 75,
      "totalCustomers": 50,
      "totalSellers": 15,
      "totalRevenue": "25000.00",
      "ordersByStatus": [...],
      "recentOrders": [...],
      "lowStockProducts": [...],
      "topProducts": [...]
    }
  }
  ```

### Get Seller Dashboard Stats
- **GET** `/dashboard/seller/:sellerId/stats`
- **Returns:**
  ```json
  {
    "stats": {
      "totalProducts": 25,
      "totalOrders": 50,
      "totalRevenue": "5000.00",
      "ordersByStatus": [...],
      "recentOrders": [...],
      "products": [...]
    }
  }
  ```

---

## 👤 **5. SELLER MANAGEMENT**

### Get All Sellers
- **GET** `/sellers`
- Returns all sellers (password excluded)

### Get Seller Profile
- **GET** `/sellers/:id`
- **Returns:**
  ```json
  {
    "seller": {
      "id": 1,
      "name": "John's Store",
      "email": "john@store.com",
      "phone": "1234567890",
      "address": "Store Address",
      "stats": {
        "totalProducts": 25,
        "totalOrders": 50,
        "totalRevenue": "5000.00"
      }
    }
  }
  ```

### Update Seller Profile
- **PUT** `/sellers/:id`
- **Body:**
  ```json
  {
    "name": "Updated Store Name",
    "phone": "9876543210",
    "address": "New Address"
  }
  ```

---

## 🔐 **6. USER AUTHENTICATION**

### Register Seller
- **POST** `/users/register/seller`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword"
  }
  ```

### Register Customer
- **POST** `/users/register/customer`
- **Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "securepassword",
    "address": "Customer Address",
    "gender": "female"
  }
  ```

### Login Seller
- **POST** `/users/login/seller`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword"
  }
  ```

### Login Customer
- **POST** `/users/login/customer`
- **Body:**
  ```json
  {
    "email": "jane@example.com",
    "password": "securepassword"
  }
  ```

---

## 🗂️ **DATABASE SCHEMA**

### Models and Relationships

#### Product
- sellerId (FK → Seller)
- categoryId (FK → Category)
- name, description, price, stock, image

#### Category
- name, description
- hasMany Products

#### Order
- customerId (FK → Customer)
- sellerId (FK → Seller)
- totalAmount, status, shippingAddress
- hasMany OrderItems

#### OrderItem
- orderId (FK → Order)
- productId (FK → Product)
- quantity, price

#### Seller
- name, email, password, phone, address
- hasMany Products, Orders

#### Customer
- name, email, password, address, gender
- hasMany Orders

---

## 🎯 **FRONTEND INTEGRATION GUIDE**

### For Admin Panel (Seller):

1. **Product List Page:**
   - Fetch products: `GET /api/products?sellerId={sellerId}`
   - Filter by category: `GET /api/products?sellerId={sellerId}&categoryId={categoryId}`
   - Add product: `POST /api/products`
   - Update product: `PUT /api/products/:id`
   - Delete product: `DELETE /api/products/:id`

2. **Dashboard:**
   - Get stats: `GET /api/dashboard/seller/:sellerId/stats`

3. **Orders:**
   - Get orders: `GET /api/orders/seller/:sellerId`
   - Update status: `PUT /api/orders/:id/status`

4. **Profile:**
   - View profile: `GET /api/sellers/:id`
   - Update profile: `PUT /api/sellers/:id`

5. **Categories:**
   - Get all categories: `GET /api/categories`
   - Add category: `POST /api/categories`

---

## ⚠️ **ERROR RESPONSES**

All error responses follow this format:
```json
{
  "message": "Error description"
}
```

**Common HTTP Status Codes:**
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 409: Conflict
- 500: Internal Server Error

---

## 🔧 **ENVIRONMENT VARIABLES**

Required in `.env` file:
```
PORT=5000
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

---

## 📝 **NOTES**

1. All product image uploads use Cloudinary
2. JWT tokens expire in 24 hours
3. Passwords are hashed using bcrypt
4. Stock is automatically updated when orders are created
5. Cannot delete categories that have products
6. Order statuses must be one of: pending, confirmed, processing, shipped, delivered, cancelled
