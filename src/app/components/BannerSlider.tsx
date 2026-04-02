import { useEffect, useRef } from 'react';
import Slider from 'react-slick';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';

const banners = [
  {
    id: 1,
    title: 'Fashion Sale!',
    subtitle: 'Up to 75% OFF',
    description: 'On all clothing',
    bgColor: 'from-pink-500 to-rose-600',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    id: 2,
    title: 'New Arrivals',
    subtitle: 'Summer Collection 2026',
    description: 'Discover the latest trends',
    bgColor: 'from-purple-500 to-indigo-600',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    id: 3,
    title: 'Ethnic Wear',
    subtitle: 'Traditional Elegance',
    description: 'Beautiful sarees & kurtas',
    bgColor: 'from-orange-500 to-red-600',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    id: 4,
    title: "Men's Collection",
    subtitle: 'Style Meets Comfort',
    description: 'Premium shirts & formals',
    bgColor: 'from-blue-500 to-indigo-600',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
];

export function BannerSlider() {
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: false,
    dotsClass: 'slick-dots !bottom-2',
  };

  return (
    <div className="relative overflow-hidden">
      <Slider ref={sliderRef} {...settings}>
        {banners.map((banner) => (
          <div key={banner.id}>
            <div className={`bg-gradient-to-r ${banner.bgColor} relative overflow-hidden`}>
              <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div className="text-white z-10">
                    <div className="inline-block bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs mb-2">
                      Limited Time Offer
                    </div>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-1">
                      {banner.title}
                    </h2>
                    <p className="text-xl md:text-2xl font-semibold mb-1">
                      {banner.subtitle}
                    </p>
                    <p className="text-sm md:text-base mb-4 opacity-90">
                      {banner.description}
                    </p>
                    <Link
                      to="/products"
                      className="inline-flex items-center bg-white text-gray-800 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg text-sm"
                    >
                      Shop Now
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                  <div className="hidden md:block">
                    <div className="relative h-40 lg:h-48 rounded-xl overflow-hidden shadow-xl">
                      <img
                        src={banner.image}
                        alt={banner.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
