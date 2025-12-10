import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import trainersData from '../data/trainers.json';
import testimonialsData from '../data/testimonials.json';

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">About FitHub</h1>
          <p className="text-xl text-primary-100">
            Your premier fitness destination since 2010
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-secondary-900 mb-4">
                Who We Are
              </h2>
              <p className="text-secondary-600 mb-4">
                FitHub is a state-of-the-art fitness facility dedicated to helping individuals
                achieve their health and wellness goals. With over a decade of experience, we've
                built a community of fitness enthusiasts ranging from beginners to elite athletes.
              </p>
              <p className="text-secondary-600 mb-4">
                Our mission is to provide accessible, high-quality fitness programs led by certified
                professionals in a supportive and inclusive environment.
              </p>
              <p className="text-secondary-600">
                Whether you're looking to build strength, improve flexibility, or enhance your overall
                wellness, we have the expertise and facilities to support your journey.
              </p>
            </div>
            <div className="bg-primary-100 rounded-lg h-96"></div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Meet Our Expert Trainers"
            subtitle="Learn from the best in the fitness industry"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {trainersData.map((trainer) => (
              <Card key={trainer.id} className="text-center">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-bold text-secondary-900">{trainer.name}</h3>
                <p className="text-sm text-primary-600 font-semibold mb-2">
                  {trainer.specialization}
                </p>
                <p className="text-sm text-secondary-600">{trainer.experience}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="What Our Members Say"
            subtitle="Real stories from real people"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {testimonialsData.map((testimonial) => (
              <Card key={testimonial.id}>
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-3 object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-secondary-900">{testimonial.name}</h4>
                    <p className="text-sm text-secondary-500">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-secondary-600 mb-4">{testimonial.content}</p>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
