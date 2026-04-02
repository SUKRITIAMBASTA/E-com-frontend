import { User, Package, MapPin, Heart, Settings, LogOut, ChevronRight } from 'lucide-react';

export function ProfilePage() {
  const menuItems = [
    { icon: Package, label: 'My Orders', count: 5, color: 'text-blue-500' },
    { icon: Heart, label: 'Wishlist', count: 12, color: 'text-pink-500' },
    { icon: MapPin, label: 'Saved Addresses', count: 2, color: 'text-green-500' },
    { icon: Settings, label: 'Settings', color: 'text-gray-500' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg p-6 mb-6 text-white">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-pink-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-1">John Doe</h1>
              <p className="text-sm opacity-90">john.doe@example.com</p>
              <p className="text-sm opacity-90">+91 98765 43210</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-lg overflow-hidden mb-6">
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 ${
                index !== menuItems.length - 1 ? 'border-b' : ''
              }`}
            >
              <div className="flex items-center space-x-4">
                <item.icon className={`w-6 h-6 ${item.color}`} />
                <span className="font-medium text-gray-800">{item.label}</span>
              </div>
              <div className="flex items-center space-x-2">
                {item.count && (
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {item.count}
                  </span>
                )}
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </button>
          ))}
        </div>

        {/* Account Details */}
        <div className="bg-white rounded-lg p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Account Details</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 block mb-1">Full Name</label>
              <input
                type="text"
                defaultValue="John Doe"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 block mb-1">Email</label>
              <input
                type="email"
                defaultValue="john.doe@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 block mb-1">Phone</label>
              <input
                type="tel"
                defaultValue="+91 98765 43210"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <button className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600">
              Save Changes
            </button>
          </div>
        </div>

        {/* Rewards */}
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg p-6 mb-6 text-white">
          <h2 className="text-lg font-bold mb-2">Your Rewards</h2>
          <p className="text-3xl font-bold mb-1">250 Points</p>
          <p className="text-sm opacity-90">Redeem points for discounts on your next order!</p>
        </div>

        {/* Logout Button */}
        <button className="w-full flex items-center justify-center space-x-2 bg-white text-red-500 py-3 rounded-lg font-semibold hover:bg-red-50 border border-red-200">
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
