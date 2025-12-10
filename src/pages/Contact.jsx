import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', subject: '', message: '' });
    alert('Thank you for your message! We\'ll get back to you soon.');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-primary-100">
            We'd love to hear from you
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <SectionHeading
                title="Get in Touch"
                centered={false}
                className="mb-8"
              />
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-secondary-900 font-semibold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-secondary-900 font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-secondary-900 font-semibold mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-secondary-900 font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Your message here..."
                  />
                </div>
                <Button variant="primary" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <SectionHeading
                title="Contact Information"
                centered={false}
                className="mb-8"
              />
              <div className="space-y-6">
                <Card>
                  <h4 className="text-lg font-bold text-secondary-900 mb-2">
                    Address
                  </h4>
                  <p className="text-secondary-600">
                    123 Fitness Street<br />
                    Wellness City, WC 12345<br />
                    United States
                  </p>
                </Card>
                <Card>
                  <h4 className="text-lg font-bold text-secondary-900 mb-2">
                    Phone
                  </h4>
                  <p className="text-secondary-600">
                    Main: (555) 123-4567<br />
                    Support: (555) 123-4568
                  </p>
                </Card>
                <Card>
                  <h4 className="text-lg font-bold text-secondary-900 mb-2">
                    Email
                  </h4>
                  <p className="text-secondary-600">
                    info@fithub.com<br />
                    support@fithub.com
                  </p>
                </Card>
                <Card>
                  <h4 className="text-lg font-bold text-secondary-900 mb-2">
                    Hours
                  </h4>
                  <p className="text-secondary-600">
                    Monday - Friday: 6:00 AM - 10:00 PM<br />
                    Saturday: 7:00 AM - 9:00 PM<br />
                    Sunday: 9:00 AM - 7:00 PM
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
