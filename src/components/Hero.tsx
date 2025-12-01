import { useState, useEffect, useRef } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

interface HeroImageData {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  isActive: boolean;
  createdAt?: string;
}

const HERO_IMAGES_KEY = 'hero-images';

export default function Hero() {
  const [heroImages, setHeroImages] = useState<HeroImageData[]>([]);
  const [loading, setLoading] = useState(true);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 20 });

  useEffect(() => {
    fetchAllHeroImages();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!emblaApi || heroImages.length <= 1) return;

    const startAutoplay = () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
      autoplayRef.current = setInterval(() => {
        emblaApi.scrollNext();
      }, 5000); // 5 seconds delay
    };

    startAutoplay();

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [emblaApi, heroImages.length]);

  const fetchAllHeroImages = () => {
    try {
      const storedImages = localStorage.getItem(HERO_IMAGES_KEY);
      if (storedImages) {
        const images = JSON.parse(storedImages);
        if (images.length > 0) {
          setHeroImages(images);
        } else {
          // Default fallback if no images
          setHeroImages([{
            id: 'default',
            imageUrl: 'https://images.unsplash.com/photo-1583401286295-0a5a0e0a3e45',
            title: 'Elegance in Every Thread',
            subtitle: 'Discover our curated collection of premium hijabs, crafted with the finest fabrics and attention to detail.',
            buttonText: 'Shop Collection',
            buttonLink: '#',
            isActive: true
          }]);
        }
      } else {
        // Default fallback if no images
        setHeroImages([{
          id: 'default',
          imageUrl: 'https://images.unsplash.com/photo-1583401286295-0a5a0e0a3e45',
          title: 'Elegance in Every Thread',
          subtitle: 'Discover our curated collection of premium hijabs, crafted with the finest fabrics and attention to detail.',
          buttonText: 'Shop Collection',
          buttonLink: '#',
          isActive: true
        }]);
      }
    } catch (error) {
      console.error('Error fetching hero images from localStorage:', error);
      // Default fallback if error
      setHeroImages([{
        id: 'default',
        imageUrl: 'https://images.unsplash.com/photo-1583401286295-0a5a0e0a3e45',
        title: 'Elegance in Every Thread',
        subtitle: 'Discover our curated collection of premium hijabs, crafted with the finest fabrics and attention to detail.',
        buttonText: 'Shop Collection',
        buttonLink: '#',
        isActive: true
      }]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="container mx-auto px-4">
          <div className="min-h-[500px] md:min-h-[600px] flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <div className="embla h-full overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex h-full">
          {heroImages.map((slide) => (
            <div key={slide.id} className="embla__slide flex-[0_0_100%] min-w-0 h-full">
              {/* Full-screen Background Image */}
              <img
                src={slide.imageUrl}
                alt={slide.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/1920x1080?text=Image+Not+Available';
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}