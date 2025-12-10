import SectionHeading from '@/components/SectionHeading';
import StatCounter from '@/components/StatCounter';
import Card from '@/components/Card';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-4">
            About Our Gym
          </h1>
          <p className="text-xl text-center max-w-3xl mx-auto">
            Building stronger bodies and minds since day one
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <SectionHeading 
              title="Our Story" 
              subtitle="From humble beginnings to a community fitness hub"
            />
            <p className="text-gray-700 mb-4 leading-relaxed">
              Founded with a vision to create more than just a place to work out, our gym has 
              become a cornerstone of health and wellness in our community. What started as a 
              small facility with basic equipment has evolved into a state-of-the-art fitness 
              center that caters to everyone, from beginners taking their first steps toward 
              fitness to elite athletes pushing their limits.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our journey has been guided by a simple belief: fitness should be accessible, 
              enjoyable, and transformative. We&apos;ve grown alongside our members, constantly 
              evolving to meet their needs while maintaining the supportive, family-like 
              atmosphere that makes us unique.
            </p>
          </div>
          <div className="bg-gray-300 h-96 rounded-lg flex items-center justify-center">
            <span className="text-gray-600 text-xl">Gym Story Image</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-12 mb-20">
          <SectionHeading 
            title="Our Mission" 
            subtitle="What drives us every day"
            centered
          />
          <p className="text-gray-800 text-lg leading-relaxed max-w-4xl mx-auto text-center">
            To empower individuals to achieve their fitness goals by providing world-class 
            facilities, expert guidance, and a supportive community. We believe that everyone 
            deserves access to the tools, knowledge, and motivation needed to transform their 
            lives through fitness. Our commitment extends beyond physical training to encompass 
            mental well-being, nutritional guidance, and lifestyle coaching, ensuring our 
            members achieve holistic health and lasting results.
          </p>
        </div>

        <div className="mb-20">
          <SectionHeading 
            title="Our Core Values" 
            subtitle="The principles that guide everything we do"
            centered
          />
          <div className="grid md:grid-cols-3 gap-8">
            <Card hover>
              <div className="p-8">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Community</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  We foster a welcoming environment where members support and motivate each other, 
                  creating lasting friendships and accountability partnerships that extend beyond 
                  the gym floor.
                </p>
              </div>
            </Card>

            <Card hover>
              <div className="p-8">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Excellence</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  We maintain the highest standards in equipment, training programs, and customer 
                  service, continuously improving to provide the best possible experience for our 
                  members.
                </p>
              </div>
            </Card>

            <Card hover>
              <div className="p-8">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Empowerment</h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  We believe in equipping our members with knowledge, skills, and confidence to 
                  take control of their health journey and achieve sustainable, life-changing 
                  results.
                </p>
              </div>
            </Card>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-12">
          <SectionHeading 
            title="Our Impact" 
            subtitle="Numbers that tell our story"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
            <StatCounter value="15" label="Years Operating" suffix="+" />
            <StatCounter value="2,500" label="Active Members" suffix="+" />
            <StatCounter value="25" label="Expert Trainers" />
          </div>
        </div>
      </section>
    </div>
  );
}
