import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import membershipData from '../data/membership.json';

export default function Membership() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Membership Plans</h1>
          <p className="text-xl text-primary-100">
            Choose the perfect plan for your fitness goals
          </p>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Our Plans"
            subtitle="Find the membership that works best for you"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {membershipData.map((plan) => (
              <Card
                key={plan.id}
                className={`flex flex-col ${
                  plan.popular ? 'ring-2 ring-primary-600 relative' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold text-secondary-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-secondary-600 mb-4 text-sm">
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-primary-600">
                    ${plan.price}
                  </span>
                  <span className="text-secondary-600 ml-2">/{plan.duration}</span>
                </div>
                <ul className="flex-1 space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-secondary-700"
                    >
                      <span className="text-primary-600 font-bold mt-1">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.popular ? 'primary' : 'outline'}
                  className="w-full"
                >
                  Choose Plan
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about our memberships"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <h4 className="text-lg font-bold text-secondary-900 mb-3">
                Can I pause my membership?
              </h4>
              <p className="text-secondary-600">
                Yes, we offer the option to pause your membership for up to 3 months per year.
                Contact our support team for details.
              </p>
            </Card>
            <Card>
              <h4 className="text-lg font-bold text-secondary-900 mb-3">
                Is there a contract?
              </h4>
              <p className="text-secondary-600">
                No long-term contracts required. You can cancel anytime with 30 days notice.
              </p>
            </Card>
            <Card>
              <h4 className="text-lg font-bold text-secondary-900 mb-3">
                Can I upgrade or downgrade?
              </h4>
              <p className="text-secondary-600">
                Absolutely! You can change your membership plan at any time. Changes take effect
                on your next billing cycle.
              </p>
            </Card>
            <Card>
              <h4 className="text-lg font-bold text-secondary-900 mb-3">
                Do you offer student discounts?
              </h4>
              <p className="text-secondary-600">
                Yes, we offer 15% off for students with valid ID. Ask about our special discounts!
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
