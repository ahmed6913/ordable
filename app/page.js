"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getProducts, createOrder, trackOrder } from "../lib/api";

// Components
const ProductCard = ({ product, onAddToCart }) => (
  <div className="border p-4 rounded-lg shadow hover:shadow-lg transition">
    {product.image && (
      <Image
        src={product.image}
        alt={product.name}
        width={300}
        height={192}
        className="h-48 w-full object-cover mb-4 rounded"
      />
    )}
    <h2 className="font-semibold text-lg">{product.name}</h2>
    <p className="text-gray-600 text-sm mt-1">{product.description}</p>
    <p className="text-gray-900 font-bold mt-2">${product.price}</p>
    <button
      onClick={() => onAddToCart(product)}
      className="mt-4 w-full bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
    >
      Add to Cart
    </button>
  </div>
);

const Cart = ({ cart, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Shopping Cart ({cart.length})</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center py-2 border-b"
            >
              <div>
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-sm text-gray-600">${item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  className="px-2 py-1 bg-gray-200 rounded"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="px-2 py-1 bg-gray-200 rounded"
                >
                  +
                </button>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="ml-2 px-2 py-1 bg-red-500 text-white rounded text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="mt-4 pt-4 border-t">
            <div className="flex justify-between items-center font-bold">
              <span>Total: ${total.toFixed(2)}</span>
              <button
                onClick={onCheckout}
                className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const OrderTracking = ({ onTrackOrder, trackingResult, trackingLoading }) => {
  const [trackingId, setTrackingId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (trackingId.trim()) {
      onTrackOrder(trackingId.trim());
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Track Your Order</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            placeholder="Enter order ID or tracking number"
            className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={trackingLoading}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {trackingLoading ? "Tracking..." : "Track"}
          </button>
        </div>
      </form>

      {trackingResult && (
        <div className="mt-4 p-4 bg-gray-50 rounded">
          <h3 className="font-medium mb-2">Order Details</h3>
          <pre className="text-sm text-gray-700 whitespace-pre-wrap">
            {JSON.stringify(trackingResult, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default function Home() {
  const [currentView, setCurrentView] = useState("products"); // products, cart, tracking
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [trackingResult, setTrackingResult] = useState(null);
  const [trackingLoading, setTrackingLoading] = useState(false);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);

        // Fallback to mock data if API fails
        const mockProducts = [
          {
            id: "adidas-gazelle-vintage",
            name: "Adidas Gazelle Vintage",
            description: "Classic vintage sneakers with premium materials",
            price: 89.99,
            image: "https://via.placeholder.com/300x192?text=Adidas+Gazelle",
          },
        ];
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = async () => {
    try {
      const orderData = {
        items: cart.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.price,
        })),
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        customer: {
          name: "Test",
          email: "test@example.com",
        },
      };

      const result = await createOrder(orderData);
      alert(`Order placed successfully! Order ID: ${result.id || "N/A"}`);
      setCart([]);
    } catch (error) {
      console.error("Checkout error:", error);
      alert(`Error placing order: ${error.message}`);
    }
  };

  const handleTrackOrder = async (trackingId) => {
    setTrackingLoading(true);
    try {
      const result = await trackOrder(trackingId);
      setTrackingResult(result);
    } catch (error) {
      console.error("Tracking error:", error);
      setTrackingResult({
        error: `Order not found: ${error.message}`,
        searchedId: trackingId,
      });
    } finally {
      setTrackingLoading(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading products...</p>;

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <h2 className="font-bold">API Error</h2>
          <p>{error}</p>
          <p className="mt-2 text-sm">Check the console for more details.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Ordable Store</h1>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentView("products")}
                className={`px-4 py-2 rounded ${
                  currentView === "products"
                    ? "bg-indigo-600 text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Products
              </button>
              <button
                onClick={() => setCurrentView("cart")}
                className={`px-4 py-2 rounded ${
                  currentView === "cart"
                    ? "bg-indigo-600 text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Cart ({cart.length})
              </button>
              <button
                onClick={() => setCurrentView("tracking")}
                className={`px-4 py-2 rounded ${
                  currentView === "tracking"
                    ? "bg-indigo-600 text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Track Order
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4">
        {currentView === "products" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </div>
        )}

        {currentView === "cart" && (
          <Cart
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeFromCart}
            onCheckout={handleCheckout}
          />
        )}

        {currentView === "tracking" && (
          <OrderTracking
            onTrackOrder={handleTrackOrder}
            trackingResult={trackingResult}
            trackingLoading={trackingLoading}
          />
        )}
      </main>
    </div>
  );
}
