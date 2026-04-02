import { Link } from 'react-router';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { BannerSlider } from '../components/BannerSlider';
import { categories, products } from '../data/products';

export function HomePage() {
  const featuredProducts = products.slice(0, 8);
  const trendingProducts = products.slice(8, 16);

  return (
    <div className="bg-gray-50 min-h-screen pb-20 md:pb-8">
      {/* Sliding Banner */}
      <BannerSlider />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Featured Products */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Featured Products</h2>
            <Link to="/products" className="text-sm text-pink-500 hover:text-pink-600">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Trending Products */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Trending Now</h2>
            <Link to="/products" className="text-sm text-pink-500 hover:text-pink-600">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
