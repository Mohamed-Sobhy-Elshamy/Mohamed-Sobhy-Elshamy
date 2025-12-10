import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import classesData from '../data/classes.json';

export default function Classes() {
  const [selectedLevel, setSelectedLevel] = useState('All');

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const filteredClasses = selectedLevel === 'All'
    ? classesData
    : classesData.filter(cls => cls.level === selectedLevel);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Classes</h1>
          <p className="text-xl text-primary-100">
            Find the perfect class for your fitness level
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-secondary-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                  selectedLevel === level
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-secondary-900 hover:bg-secondary-100'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Classes Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredClasses.map((cls) => (
              <Card key={cls.id} hoverable>
                <img
                  src={cls.image}
                  alt={cls.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-bold text-secondary-900 mb-2">
                  {cls.name}
                </h3>
                <div className="flex gap-2 mb-3">
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                    {cls.level}
                  </span>
                  <span className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm">
                    {cls.duration}
                  </span>
                </div>
                <p className="text-secondary-600 mb-4">
                  {cls.description}
                </p>
                <div className="space-y-2 mb-4 text-sm text-secondary-600">
                  <p><strong>Instructor:</strong> {cls.instructor}</p>
                  <p><strong>Schedule:</strong> {cls.schedule}</p>
                  <p><strong>Enrollment:</strong> {cls.enrolled}/{cls.capacity}</p>
                </div>
                <Button variant="primary" className="w-full">
                  Enroll Now
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
