import SectionHeading from '@/components/SectionHeading';
import TrainerCard from '@/components/TrainerCard';

const trainersData = [
  {
    name: 'Sarah Mitchell',
    title: 'Head Strength Coach',
    bio: 'With over 10 years of experience in strength and conditioning, Sarah specializes in powerlifting and Olympic weightlifting. She has helped dozens of athletes reach competitive levels.',
    specialties: ['Powerlifting', 'Olympic Lifting', 'Strength Training'],
    certifications: [
      'NSCA Certified Strength & Conditioning Specialist',
      'USA Weightlifting Level 2 Coach',
      'Precision Nutrition Level 1'
    ],
    socialLinks: {
      instagram: 'https://instagram.com/sarahmitchell',
      twitter: 'https://twitter.com/sarahmitchell',
      linkedin: 'https://linkedin.com/in/sarahmitchell'
    }
  },
  {
    name: 'Marcus Johnson',
    title: 'HIIT & Cardio Specialist',
    bio: 'Marcus brings high energy and motivation to every session. His background in competitive sports makes him perfect for clients looking to improve athletic performance and endurance.',
    specialties: ['HIIT', 'Cardio Training', 'Sports Performance'],
    certifications: [
      'ACE Certified Personal Trainer',
      'TRX Suspension Training Certified',
      'Certified Functional Strength Coach'
    ],
    socialLinks: {
      instagram: 'https://instagram.com/marcusjohnson',
      linkedin: 'https://linkedin.com/in/marcusjohnson'
    }
  },
  {
    name: 'Emily Rodriguez',
    title: 'Yoga & Wellness Instructor',
    bio: 'Emily combines traditional yoga practices with modern fitness science. She focuses on flexibility, mobility, and mind-body connection to help clients achieve holistic wellness.',
    specialties: ['Yoga', 'Pilates', 'Mobility Training'],
    certifications: [
      'RYT 500 Yoga Alliance Certified',
      'Certified Pilates Instructor',
      'Pre/Postnatal Fitness Specialist'
    ],
    socialLinks: {
      instagram: 'https://instagram.com/emilyrodriguez',
      twitter: 'https://twitter.com/emilyrodriguez'
    }
  },
  {
    name: 'David Chen',
    title: 'Bodybuilding & Nutrition Coach',
    bio: 'David is a competitive bodybuilder with a passion for helping clients build muscle and achieve their physique goals. His expertise in nutrition planning sets him apart.',
    specialties: ['Bodybuilding', 'Nutrition Planning', 'Muscle Hypertrophy'],
    certifications: [
      'ISSA Certified Personal Trainer',
      'Precision Nutrition Certified',
      'NASM Fitness Nutrition Specialist'
    ],
    socialLinks: {
      instagram: 'https://instagram.com/davidchen',
      linkedin: 'https://linkedin.com/in/davidchen'
    }
  },
  {
    name: 'Jessica Thompson',
    title: 'Functional Fitness Coach',
    bio: 'Jessica specializes in functional movement patterns that translate to everyday life. Her approach helps clients move better, feel better, and prevent injuries.',
    specialties: ['Functional Training', 'Injury Prevention', 'Core Strength'],
    certifications: [
      'FMS Level 2 Certified',
      'NASM Certified Personal Trainer',
      'Corrective Exercise Specialist'
    ],
    socialLinks: {
      instagram: 'https://instagram.com/jessicathompson',
      twitter: 'https://twitter.com/jessicathompson',
      linkedin: 'https://linkedin.com/in/jessicathompson'
    }
  },
  {
    name: 'Rafael Santos',
    title: 'CrossFit & Athletic Performance',
    bio: 'Rafael is a former professional athlete who now dedicates his time to helping others reach peak performance. His CrossFit expertise and athletic background make him an exceptional coach.',
    specialties: ['CrossFit', 'Olympic Lifting', 'Athletic Performance'],
    certifications: [
      'CrossFit Level 3 Trainer',
      'USA Weightlifting Sports Performance Coach',
      'CSCS Certified'
    ],
    socialLinks: {
      instagram: 'https://instagram.com/rafaelsantos',
      linkedin: 'https://linkedin.com/in/rafaelsantos'
    }
  }
];

export default function TrainersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-center mb-4">
            Meet Our Trainers
          </h1>
          <p className="text-xl text-center max-w-3xl mx-auto">
            Expert coaches dedicated to your success
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <SectionHeading
          title="Our Expert Team"
          subtitle="Each trainer brings unique expertise and passion to help you achieve your fitness goals. Whether you're a beginner or an elite athlete, our team has the knowledge and experience to guide you."
          centered
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {trainersData.map((trainer, index) => (
            <TrainerCard
              key={index}
              name={trainer.name}
              title={trainer.title}
              bio={trainer.bio}
              specialties={trainer.specialties}
              certifications={trainer.certifications}
              socialLinks={trainer.socialLinks}
            />
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-700 text-lg mb-6 max-w-2xl mx-auto">
            Book a complimentary consultation with one of our expert trainers to discuss 
            your goals and create a personalized fitness plan.
          </p>
          <button className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition-colors">
            Schedule Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
