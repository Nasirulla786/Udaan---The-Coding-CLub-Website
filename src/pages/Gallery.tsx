import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryImage {
  name: string;
  path: string;
}

export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Dynamically import all images from /public/events/
  useEffect(() => {
    const imageNames = [
      'WhatsApp Image 2026-03-30 at 4.23.50 AM.jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.51 AM (1).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.51 AM (2).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.51 AM.jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.52 AM (1).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.52 AM (2).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.52 AM.jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.53 AM (1).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.53 AM (2).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.53 AM (3).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.53 AM.jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.54 AM (1).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.54 AM (2).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.54 AM.jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.55 AM (1).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.55 AM (2).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.55 AM (3).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.55 AM.jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.56 AM (1).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.56 AM (2).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.56 AM (3).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.56 AM.jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.57 AM (1).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.57 AM (2).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.57 AM (3).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.57 AM.jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.58 AM (1).jpeg',
      'WhatsApp Image 2026-03-30 at 4.23.58 AM.jpeg',
    ];

    setImages(
      imageNames.map((name) => ({
        name,
        path: `/events/${name}`,
      }))
    );
  }, []);

  const handlePrevious = () => {
    if (!selectedImage || !images.length) return;
    const index = images.findIndex((img) => img.path === selectedImage.path);
    const newIndex = index === 0 ? images.length - 1 : index - 1;
    setSelectedImage(images[newIndex]);
    setCurrentIndex(newIndex);
  };

  const handleNext = () => {
    if (!selectedImage || !images.length) return;
    const index = images.findIndex((img) => img.path === selectedImage.path);
    const newIndex = (index + 1) % images.length;
    setSelectedImage(images[newIndex]);
    setCurrentIndex(newIndex);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h1 className="section-title mb-4">Gallery</h1>
          <p className="section-subtitle max-w-2xl mx-auto">
            Capturing moments from our events and celebrations
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {images.map((image, index) => (
            <div
              key={image.path}
              onClick={() => {
                setSelectedImage(image);
                setCurrentIndex(index);
              }}
              className="group cursor-pointer animate-fadeInUp rounded-xl overflow-hidden card-hover"
              style={{ animationDelay: `${index % 3 * 0.1}s` }}
            >
              <div className="relative h-60 bg-slate-800 overflow-hidden rounded-xl">
                <img
                  src={image.path}
                  alt={image.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <span className="text-sm font-medium text-gray-200">View Full</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-4xl w-full h-[80vh] animate-scaleIn"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <img
                src={selectedImage.path}
                alt={selectedImage.name}
                className="w-full h-full object-contain rounded-lg"
              />

              {/* Navigation Buttons */}
              <button
                onClick={handlePrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 rounded-full p-3 transition-all duration-300 backdrop-blur-md"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 rounded-full p-3 transition-all duration-300 backdrop-blur-md"
              >
                <ChevronRight size={24} />
              </button>

              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 rounded-full p-3 transition-all duration-300 backdrop-blur-md text-2xl"
              >
                ✕
              </button>

              {/* Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 px-4 py-2 rounded-full text-sm backdrop-blur-md">
                {currentIndex + 1} / {images.length}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
