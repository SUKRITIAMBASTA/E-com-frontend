import { useState, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCw, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
  discount?: number;
}

export function ProductImageGallery({ images, productName, discount }: ProductImageGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [is360View, setIs360View] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handle360Start = (e: React.MouseEvent | React.TouchEvent) => {
    if (!is360View) return;
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
  };

  const handle360Move = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !is360View) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const diff = clientX - startX;
    setRotation((prev) => prev + diff * 0.5);
    setStartX(clientX);
  };

  const handle360End = () => {
    setIsDragging(false);
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  const toggle360View = () => {
    setIs360View(!is360View);
    setRotation(0);
    setIsZoomed(false);
  };

  return (
    <>
      <div className="bg-white rounded-lg overflow-hidden">
        {/* Main Image Display */}
        <div className="relative aspect-square bg-gray-100">
          <div
            ref={containerRef}
            className={`w-full h-full overflow-hidden ${
              is360View ? 'cursor-grab active:cursor-grabbing' : ''
            }`}
            onMouseDown={handle360Start}
            onMouseMove={handle360Move}
            onMouseUp={handle360End}
            onMouseLeave={handle360End}
            onTouchStart={handle360Start}
            onTouchMove={handle360Move}
            onTouchEnd={handle360End}
          >
            <img
              src={images[selectedImageIndex]}
              alt={`${productName} - View ${selectedImageIndex + 1}`}
              className={`w-full h-full object-cover transition-transform duration-200 ${
                isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              style={
                is360View
                  ? {
                      transform: `rotate(${rotation}deg) scale(${isZoomed ? 1.5 : 1})`,
                    }
                  : undefined
              }
              onClick={() => !is360View && toggleZoom()}
            />
          </div>

          {/* Discount Badge */}
          {discount && (
            <div className="absolute top-4 left-4 bg-pink-500 text-white px-3 py-1 rounded-full font-semibold shadow-lg">
              {discount}% OFF
            </div>
          )}

          {/* 360 View Indicator */}
          {is360View && (
            <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1">
              <RotateCw className="w-4 h-4" />
              <span>Drag to rotate</span>
            </div>
          )}

          {/* Navigation Arrows */}
          {images.length > 1 && !is360View && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Control Buttons */}
          <div className="absolute bottom-4 right-4 flex space-x-2">
            <button
              onClick={toggleZoom}
              className="bg-white/90 hover:bg-white p-2 rounded-lg shadow-lg transition"
              title={isZoomed ? 'Zoom out' : 'Zoom in'}
            >
              {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
            </button>
            <button
              onClick={toggle360View}
              className={`${
                is360View ? 'bg-pink-500 text-white' : 'bg-white/90 text-gray-800'
              } hover:bg-pink-600 hover:text-white p-2 rounded-lg shadow-lg transition`}
              title="360° View"
            >
              <RotateCw className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsFullscreen(true)}
              className="bg-white/90 hover:bg-white p-2 rounded-lg shadow-lg transition"
              title="Fullscreen"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="p-4 flex space-x-2 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImageIndex(index)}
              className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition ${
                selectedImageIndex === index
                  ? 'border-pink-500 ring-2 ring-pink-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <img
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* View Labels */}
        <div className="px-4 pb-4 flex items-center justify-center space-x-4 text-sm text-gray-600">
          <span className="flex items-center">
            <ZoomIn className="w-4 h-4 mr-1" />
            Zoom View
          </span>
          <span>•</span>
          <span className="flex items-center">
            <RotateCw className="w-4 h-4 mr-1" />
            360° Rotate
          </span>
          <span>•</span>
          <span>{images.length} Views</span>
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setIsFullscreen(false)}
          >
            <button
              onClick={() => setIsFullscreen(false)}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-2 rounded-full text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative max-w-6xl w-full">
              <img
                src={images[selectedImageIndex]}
                alt={productName}
                className="w-full h-auto max-h-[90vh] object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevImage();
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-3 rounded-full text-white"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextImage();
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 p-3 rounded-full text-white"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImageIndex(index);
                    }}
                    className={`w-2 h-2 rounded-full transition ${
                      selectedImageIndex === index ? 'bg-white' : 'bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
