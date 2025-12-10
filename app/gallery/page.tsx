'use client';

import { useState } from 'react';
import SectionHeading from '@/components/SectionHeading';
import Lightbox from '@/components/Lightbox';

type Category = 'all' | 'strength' | 'cardio' | 'studio' | 'amenities';

interface GalleryImage {
  id: number;
  category: Category;
  alt: string;
  placeholder: string;
}

const galleryImages: GalleryImage[] = [
  { id: 1, category: 'strength', alt: 'Free weights section with dumbbells and barbells', placeholder: 'Free Weights Area' },
  { id: 2, category: 'strength', alt: 'Power rack and Olympic lifting platform', placeholder: 'Power Rack Zone' },
  { id: 3, category: 'cardio', alt: 'Row of modern treadmills with TV screens', placeholder: 'Treadmill Section' },
  { id: 4, category: 'cardio', alt: 'Indoor cycling studio with bikes', placeholder: 'Cycling Studio' },
  { id: 5, category: 'studio', alt: 'Yoga studio with mats and props', placeholder: 'Yoga Studio' },
  { id: 6, category: 'studio', alt: 'Group fitness class in progress', placeholder: 'Group Fitness' },
  { id: 7, category: 'strength', alt: 'Cable machine and functional trainer', placeholder: 'Cable Machines' },
  { id: 8, category: 'cardio', alt: 'Rowing machines in cardio area', placeholder: 'Rowing Zone' },
  { id: 9, category: 'amenities', alt: 'Modern locker room facilities', placeholder: 'Locker Rooms' },
  { id: 10, category: 'amenities', alt: 'Juice bar and recovery lounge', placeholder: 'Juice Bar' },
  { id: 11, category: 'strength', alt: 'Smith machine and leg press equipment', placeholder: 'Leg Equipment' },
  { id: 12, category: 'studio', alt: 'Pilates reformer studio', placeholder: 'Pilates Studio' },
  { id: 13, category: 'cardio', alt: 'Stair climbers and ellipticals', placeholder: 'Cardio Equipment' },
  { id: 14, category: 'strength', alt: 'Functional training area with TRX', placeholder: 'Functional Zone' },
  { id: 15, category: 'amenities', alt: 'Recovery area with massage chairs', placeholder: 'Recovery Area' },
];

const categories = [
  { value: 'all' as Category, label: 'All' },
  { value: 'strength' as Category, label: 'Strength Training' },
  { value: 'cardio' as Category, label: 'Cardio' },
  { value: 'studio' as Category, label: 'Studios' },
  { value: 'amenities' as Category, label: 'Amenities' },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-4">
            Our Facilities
          </h1>
          <p className="text-xl text-center max-w-3xl mx-auto">
            Take a virtual tour of our state-of-the-art gym
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <SectionHeading
          title="Explore Our Gym"
          subtitle="From cutting-edge equipment to comfortable amenities, we've created a space where you can achieve your fitness goals."
          centered
        />

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                selectedCategory === category.value
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
              aria-pressed={selectedCategory === category.value}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <button
              key={image.id}
              onClick={() => setLightboxImage(image)}
              className="relative h-64 bg-gray-300 rounded-lg overflow-hidden group cursor-pointer"
              aria-label={`View larger image: ${image.alt}`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-gray-600 text-lg font-medium text-center px-4">
                  {image.placeholder}
                </span>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                  />
                </svg>
              </div>
            </button>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No images found in this category.</p>
          </div>
        )}

        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Experience It In Person
          </h2>
          <p className="text-gray-700 text-lg mb-6 max-w-2xl mx-auto">
            Pictures don&apos;t do it justice! Schedule a free tour to see our facilities, 
            meet our trainers, and experience the energy of our community.
          </p>
          <button className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition-colors">
            Schedule a Tour
          </button>
        </div>
      </section>

      {lightboxImage && (
        <Lightbox
          imageUrl={`/placeholder-${lightboxImage.id}.jpg`}
          imageAlt={lightboxImage.alt}
          onClose={() => setLightboxImage(null)}
        />
      )}
    </div>
  );
}
