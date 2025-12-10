import SectionHeading from '../components/SectionHeading';

export default function Gallery() {
  const galleryItems = [
    {
      id: 1,
      title: 'Studio Classes',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=400&fit=crop',
    },
    {
      id: 2,
      title: 'Strength Training',
      image: 'https://images.unsplash.com/photo-1516959915551-4e2f32936a96?w=500&h=400&fit=crop',
    },
    {
      id: 3,
      title: 'Yoga Sessions',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=400&fit=crop',
    },
    {
      id: 4,
      title: 'Cardio Zone',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=400&fit=crop',
    },
    {
      id: 5,
      title: 'Locker Rooms',
      image: 'https://images.unsplash.com/photo-1570829029646-a2ad6e47fe41?w=500&h=400&fit=crop',
    },
    {
      id: 6,
      title: 'Swimming Pool',
      image: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=500&h=400&fit=crop',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Gallery</h1>
          <p className="text-xl text-primary-100">
            Explore our state-of-the-art facilities
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Our Facilities"
            subtitle="Take a look at what we have to offer"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-lg h-64 md:h-80 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
                  <h3 className="text-white text-xl font-bold text-center">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
