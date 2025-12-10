import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import blogData from '../data/blog.json';

export default function Blog() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Blog</h1>
          <p className="text-xl text-primary-100">
            Tips, insights, and stories from the fitness world
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Latest Articles"
            subtitle="Stay informed with our fitness tips and wellness advice"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogData.map((post) => (
              <Card key={post.id} hoverable>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <div className="flex gap-2 mb-3">
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                  <span className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs">
                    {post.readTime} min read
                  </span>
                </div>
                <h3 className="text-xl font-bold text-secondary-900 mb-2">
                  {post.title}
                </h3>
                <p className="text-secondary-600 mb-4">
                  {post.excerpt}
                </p>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-secondary-500">
                    <p className="font-semibold">{post.author}</p>
                    <p>{new Date(post.date).toLocaleDateString()}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <SectionHeading
            title="Subscribe to Our Newsletter"
            subtitle="Get the latest fitness tips and insights delivered to your inbox"
            className="mb-8 text-white"
          />
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-secondary-900 focus:outline-none"
            />
            <Button variant="secondary" size="md">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
