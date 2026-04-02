import { Link } from 'react-router';

interface CategoryCardProps {
  id: string;
  name: string;
  icon: string;
}

export function CategoryCard({ id, name, icon }: CategoryCardProps) {
  return (
    <Link
      to={`/products?category=${id}`}
      className="flex flex-col items-center space-y-2 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
    >
      <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center text-3xl">
        {icon}
      </div>
      <span className="text-sm text-center text-gray-700">{name}</span>
    </Link>
  );
}
