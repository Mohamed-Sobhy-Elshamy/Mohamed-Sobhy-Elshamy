import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeading from '../components/SectionHeading';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to FitHub
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            Transform your fitness journey with world-class trainers and state-of-the-art facilities
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="secondary" size="lg">
              Get Started
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Why Choose FitHub?"
            subtitle="Everything you need for a successful fitness journey"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hoverable className="text-center">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="text-xl font-bold mb-3 text-secondary-900">Expert Trainers</h3>
              <p className="text-secondary-600">
                Learn from certified professionals with years of experience
              </p>
            </Card>
            <Card hoverable className="text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3 text-secondary-900">Diverse Classes</h3>
              <p className="text-secondary-600">
                From yoga to strength training, we have something for everyone
              </p>
            </Card>
            <Card hoverable className="text-center">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-bold mb-3 text-secondary-900">Results Driven</h3>
              <p className="text-secondary-600">
                Achieve your fitness goals with our proven programs
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <SectionHeading
            title="Ready to Start Your Fitness Journey?"
            subtitle="Join hundreds of members achieving their goals at FitHub"
            className="mb-8"
          />
          <Link to="/membership">
            <Button variant="primary" size="lg">
              View Membership Plans
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
