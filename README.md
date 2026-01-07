# TastyBites - Food Ordering App

A full-stack food ordering application built with Next.js, TypeScript, Node.js, MongoDB, and Mongoose.

## 🚀 Features

- **Beautiful Modern UI** - Dark theme with glassmorphism effects and smooth animations
- **User Authentication** - Register, login with JWT-based authentication
- **Menu Browsing** - Browse food items by category with search and filters
- **Shopping Cart** - Add items, update quantities, with persistent storage
- **Checkout Flow** - Multi-step checkout with address and payment selection
- **Order Management** - Track orders and view order history
- **Responsive Design** - Works perfectly on all devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, React
- **Styling**: Custom CSS with CSS Variables
- **State Management**: Zustand with persistence
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with bcrypt password hashing

## 📦 Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd foodorderingapp
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the root directory with the following variables:

```env
MONGODB_URI=mongodb://localhost:27017/foodorderingapp
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-key
```

4. Make sure MongoDB is running on your machine

5. Start the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
foodorderingapp/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── menu/          # Menu CRUD endpoints
│   │   │   ├── categories/    # Categories endpoints
│   │   │   └── orders/        # Orders endpoints
│   │   ├── auth/              # Auth pages (login, register)
│   │   ├── menu/              # Menu page
│   │   ├── cart/              # Shopping cart page
│   │   ├── checkout/          # Checkout page
│   │   └── order-confirmation/ # Order confirmation page
│   ├── components/            # React components
│   ├── lib/                   # Utility functions
│   ├── models/                # Mongoose models
│   ├── store/                 # Zustand store
│   └── types/                 # TypeScript types
├── public/                    # Static assets
└── package.json
```

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Menu

- `GET /api/menu` - Get all menu items (with filtering)
- `POST /api/menu` - Create menu item (admin)
- `GET /api/menu/[id]` - Get single menu item
- `PUT /api/menu/[id]` - Update menu item
- `DELETE /api/menu/[id]` - Delete menu item

### Categories

- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category

### Orders

- `GET /api/orders` - Get orders (with filtering)
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get single order
- `PUT /api/orders/[id]` - Update order status

## 🎨 Design Features

- Dark theme with orange accent colors
- Glassmorphism effects on cards and modals
- Smooth hover animations and transitions
- Custom scrollbar styling
- Floating food emoji animations
- Gradient text and buttons

## 📱 Pages

1. **Home** - Hero section, categories, featured items, features, CTA
2. **Menu** - Full menu with search and category filters
3. **Cart** - Shopping cart with quantity controls
4. **Checkout** - Multi-step checkout (address → payment → review)
5. **Order Confirmation** - Success page with order details
6. **Login/Register** - Authentication pages

## 🔧 Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📄 License

MIT License
