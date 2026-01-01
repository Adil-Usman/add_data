# Etsy Clone - Full Stack E-commerce Platform

A full-featured e-commerce platform inspired by Etsy, built with React, Node.js, Express, and MongoDB.

## Features

### For Buyers
- Browse and search products with filters
- View detailed product information with reviews
- Add products to cart
- Secure checkout process
- Order tracking and history
- User authentication and profile management

### For Sellers
- Seller dashboard with analytics
- Product management (CRUD operations)
- Order management
- Shop customization

### Technical Features
- RESTful API architecture
- JWT authentication
- MongoDB database with Mongoose ODM
- React Router for navigation
- Context API for state management
- Tailwind CSS for styling
- Responsive design

## Tech Stack

**Frontend:**
- React 19
- React Router DOM
- Axios
- Tailwind CSS 4
- Context API

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- Bcrypt.js

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd etsy-clone
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables
Create a `.env` file in the root directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/etsy-clone
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

4. Start MongoDB
Make sure MongoDB is running on your system.

5. Seed the database (optional)
```bash
node server/seed.js
```

This will create sample data including:
- Test users (buyer, seller, admin)
- Categories
- Sample products

### Running the Application

**Development Mode (Frontend + Backend):**
```bash
npm run dev:all
```

This will start:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

**Or run separately:**

Frontend only:
```bash
npm run dev
```

Backend only:
```bash
npm run server
```

### Test Accounts

After seeding the database, you can use these accounts:

**Seller Account:**
- Email: seller@example.com
- Password: password123

**Buyer Account:**
- Email: buyer@example.com
- Password: password123

**Admin Account:**
- Email: admin@example.com
- Password: password123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (seller only)
- `PUT /api/products/:id` - Update product (seller only)
- `DELETE /api/products/:id` - Delete product (seller only)
- `POST /api/products/:id/reviews` - Add product review (protected)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (admin only)
- `PUT /api/categories/:id` - Update category (admin only)
- `DELETE /api/categories/:id` - Delete category (admin only)

### Cart
- `GET /api/cart` - Get user cart (protected)
- `POST /api/cart` - Add item to cart (protected)
- `PUT /api/cart/:productId` - Update cart item (protected)
- `DELETE /api/cart/:productId` - Remove item from cart (protected)
- `DELETE /api/cart` - Clear cart (protected)

### Orders
- `POST /api/orders` - Create order (protected)
- `GET /api/orders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order by ID (protected)
- `GET /api/orders/seller` - Get seller orders (seller only)
- `PUT /api/orders/:id/pay` - Update order to paid (protected)
- `PUT /api/orders/:id/status` - Update order status (seller only)

## Project Structure

```
etsy-clone/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── categoryController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Category.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── seed.js
│   └── server.js
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProductCard.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Checkout.jsx
│   │   ├── Orders.jsx
│   │   ├── OrderDetail.jsx
│   │   ├── SellerDashboard.jsx
│   │   └── ProductForm.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── globals.css
├── .env
├── package.json
└── README.md
```

## Building for Production

```bash
npm run build
```

The build files will be in the `dist` directory.

## Future Enhancements

- Payment gateway integration (Stripe/PayPal)
- Image upload functionality
- Advanced search with Elasticsearch
- Real-time notifications
- Messaging system between buyers and sellers
- Wishlist functionality
- Product recommendations
- Admin dashboard
- Analytics and reporting
- Email notifications
- Social media integration

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
