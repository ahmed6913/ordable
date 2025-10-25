# Ordable eCommerce Storefront

A sleek and functional eCommerce storefront built with Next.js that integrates with the Ordable Store Builder API.

## Features

- 🛒 **Product Catalog**: Browse and view available products
- 🛍️ **Shopping Cart**: Add items, update quantities, and manage cart
- 💳 **Order Placement**: Complete checkout flow with order creation
- 📦 **Order Tracking**: Track existing orders by ID or tracking number
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **API Integration**: Ordable Store Builder API
- **State Management**: React useState hooks

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ordable-storefront
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Configuration**
   
   Create a `.env.local` file in the root directory with the following variables:
   ```env
   NEXT_PUBLIC_ORDABLE_BASE_URL=https://api-test.ordable.com/
   NEXT_PUBLIC_ORDABLE_API_TOKEN=2eca698f-e794-4147-8a45-d12c274ff51b
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## Usage

### Shopping Flow

1. **Browse Products**: View available products on the main page
2. **Add to Cart**: Click "Add to Cart" on any product
3. **Manage Cart**: Navigate to the Cart tab to update quantities or remove items
4. **Checkout**: Click "Checkout" to place your order

### Order Tracking

1. **Navigate to Track Order**: Click the "Track Order" tab
2. **Enter Order ID**: Input your order ID or tracking number
3. **View Details**: See order status and tracking information

## API Integration

The application integrates with the Ordable Store Builder API:

- **Base URL**: `https://api-test.ordable.com/`
- **Authentication**: Bearer token authentication
- **Documentation**: [Ordable API Docs](https://ordable.stoplight.io/docs/store-builder)

### API Endpoints Used

- `GET /products` - Fetch product catalog
- `POST /orders` - Create new orders
- `GET /orders/{id}` - Track order status

## Project Structure

```
├── app/
│   ├── layout.js          # Root layout component
│   └── page.js            # Main storefront page
├── lib/
│   └── api.js             # API utility functions
├── .env.local             # Environment variables
└── README.md              # This file
```

## Development Notes

- The application includes fallback mock data if API endpoints are unavailable
- Error handling is implemented for all API calls
- Console logging is enabled for debugging API responses
- The UI is responsive and works on all device sizes

## Troubleshooting

### API Connection Issues

If you encounter API connection problems:

1. Check that your `.env.local` file is properly configured
2. Verify the API token is valid
3. Check the browser console for detailed error messages
4. The app will fall back to mock data if the API is unavailable

### Common Issues

- **CORS Errors**: Ensure the API allows requests from localhost
- **Authentication Errors**: Verify the API token is correct
- **Network Errors**: Check your internet connection and API availability

## Future Enhancements

- User authentication and profiles
- Payment processing integration
- Advanced product filtering and search
- Order history and management
- Email notifications
- Inventory management