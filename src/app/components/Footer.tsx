import { Link } from 'react-router';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold text-white">AMI Shop</span>
            </div>
            <p className="text-sm mb-4">
              Your one-stop destination for trendy clothing. Quality fashion at affordable prices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-pink-500 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-pink-500 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-pink-500 transition">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-pink-500 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-pink-500 transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-pink-500 transition">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-pink-500 transition">
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products?category=women" className="hover:text-pink-500 transition">
                  Women's Wear
                </Link>
              </li>
              <li>
                <Link to="/products?category=men" className="hover:text-pink-500 transition">
                  Men's Wear
                </Link>
              </li>
              <li>
                <Link to="/products?category=ethnic" className="hover:text-pink-500 transition">
                  Ethnic Wear
                </Link>
              </li>
              <li>
                <Link to="/products?category=kids" className="hover:text-pink-500 transition">
                  Kids Fashion
                </Link>
              </li>
              <li>
                <Link to="/products?category=accessories" className="hover:text-pink-500 transition">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>123 Fashion Street, Style City, SC 12345</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 1234567890</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>support@amishop.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2026 AMI Shop. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-pink-500 transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-pink-500 transition">
                Terms & Conditions
              </a>
              <a href="#" className="hover:text-pink-500 transition">
                Return Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
