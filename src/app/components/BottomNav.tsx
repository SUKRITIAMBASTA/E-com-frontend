import { Home, Package, ShoppingCart, User } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useCart } from '../context/CartContext';

export function BottomNav() {
  const location = useLocation();
  const { getCartCount } = useCart();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex items-center justify-around py-2">
        <Link
          to="/"
          className={`flex flex-col items-center space-y-1 px-4 py-2 ${
            isActive('/') ? 'text-pink-500' : 'text-gray-500'
          }`}
        >
          <Home className="w-6 h-6" />
          <span className="text-xs">Home</span>
        </Link>

        <Link
          to="/products"
          className={`flex flex-col items-center space-y-1 px-4 py-2 ${
            isActive('/products') ? 'text-pink-500' : 'text-gray-500'
          }`}
        >
          <Package className="w-6 h-6" />
          <span className="text-xs">Products</span>
        </Link>

        <Link
          to="/cart"
          className={`flex flex-col items-center space-y-1 px-4 py-2 relative ${
            isActive('/cart') ? 'text-pink-500' : 'text-gray-500'
          }`}
        >
          <ShoppingCart className="w-6 h-6" />
          {getCartCount() > 0 && (
            <span className="absolute top-0 right-2 bg-pink-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              {getCartCount()}
            </span>
          )}
          <span className="text-xs">Cart</span>
        </Link>

        <Link
          to="/profile"
          className={`flex flex-col items-center space-y-1 px-4 py-2 ${
            isActive('/profile') ? 'text-pink-500' : 'text-gray-500'
          }`}
        >
          <User className="w-6 h-6" />
          <span className="text-xs">Profile</span>
        </Link>
      </div>
    </nav>
  );
}
