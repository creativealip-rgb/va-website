import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { 
  UserCheck, 
  Briefcase, 
  Plane, 
  Megaphone, 
  Share2, 
  Search,
  Calendar,
  Scale,
  FolderKanban,
  ArrowRight,
  Check,
  Clock,
  Users
} from 'lucide-react';

const services = [
  {
    icon: UserCheck,
    title: 'Personal Assistant',
    description: 'Your dedicated right hand for daily tasks, schedule management, and personal errands. We simplify your routine and provide lifestyle assistance.',
    features: [
      'Schedule and calendar management',
      'Email handling and filtering',
      'Personal errands coordination',
      'Appointment scheduling',
      'Travel bookings',
      'Lifestyle management',
    ],
    price: 'From IDR 750K/month',
  },
  {
    icon: Briefcase,
    title: 'Executive Administration',
    description: 'Professional secretarial support to keep your company organized, on target, and running at full function.',
    features: [
      'Document preparation and editing',
      'Meeting coordination and minutes',
      'Office management support',
      'Data organization',
      'Report preparation',
      'Correspondence handling',
    ],
    price: 'From IDR 1.8M/month',
  },
  {
    icon: Plane,
    title: 'Travel Management',
    description: 'Complete travel planning from hotels to itineraries. Enjoy hassle-free business and leisure trips.',
    features: [
      'Itinerary planning',
      'Hotel and flight bookings',
      'Transport arrangement',
      'Restaurant reservations',
      'Visa assistance',
      'Travel documentation',
    ],
    price: 'Custom Quote',
  },
  {
    icon: Megaphone,
    title: 'Marketing & Advertising',
    description: 'Strategic marketing support to maximize profits and develop effective sales strategies.',
    features: [
      'Marketing campaign planning',
      'Market research',
      'Brand development support',
      'Content creation assistance',
      'Advertising coordination',
      'Competitor analysis',
    ],
    price: 'From IDR 3.5M/month',
  },
  {
    icon: Share2,
    title: 'Social Media Management',
    description: 'Complete social media strategy implementation to increase brand awareness and engagement.',
    features: [
      'Content creation and curation',
      'Post scheduling',
      'Community engagement',
      'Analytics reporting',
      'Hashtag research',
      'Social media strategy',
    ],
    price: 'From IDR 3.5M/month',
  },
  {
    icon: Search,
    title: 'Research & Data Entry',
    description: 'Accurate data handling and business research to support your decision-making process.',
    features: [
      'Market research',
      'Data collection and analysis',
      'Report generation',
      'Database management',
      'Competitor research',
      'Industry analysis',
    ],
    price: 'From IDR 1.8M/month',
  },
  {
    icon: Calendar,
    title: 'Event Planning',
    description: 'Professional event coordination from preparation to execution for seamless experiences.',
    features: [
      'Venue selection and booking',
      'Vendor coordination',
      'Guest list management',
      'On-site coordination',
      'Budget management',
      'Event marketing support',
    ],
    price: 'Custom Quote',
  },
  {
    icon: Scale,
    title: 'Legal Consultant',
    description: 'Business legal advisory on regulations, contracts, and compliance matters at affordable rates.',
    features: [
      'Contract review',
      'Legal research',
      'Compliance advice',
      'Document preparation',
      'Regulatory guidance',
      'Business registration support',
    ],
    price: 'Custom Quote',
  },
  {
    icon: FolderKanban,
    title: 'Project Support',
    description: 'Dynamic assistance for project control, monitoring schedules, and miscellaneous work.',
    features: [
      'Project tracking',
      'Timeline management',
      'Status reporting',
      'Team coordination',
      'Documentation management',
      'Milestone monitoring',
    ],
    price: 'From IDR 5.8M/month',
  },
];

const onDemandPlans = [
  { name: '5 Hours', price: '750K', period: 'month', users: '1 user' },
  { name: '12 Hours', price: '1.8M', period: 'month', users: '1 user' },
  { name: '24 Hours', price: '3.5M', period: 'month', users: '1 user' },
];

const dedicatedPlans = [
  { name: '40 Hours', price: '5.8M', period: 'month', users: '3 users' },
  { name: '60 Hours', price: '8.5M', period: 'month', users: '6 users' },
  { name: '100 Hours', price: '13.5M', period: 'month', users: 'Department' },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-dark via-primary to-secondary">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-white">Our Services</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Comprehensive<br />
            <span className="text-accent">VA Services</span>
          </h1>
          <p className="text-white/80 text-lg max-w-3xl mx-auto">
            From personal assistance to enterprise solutions, we offer a full range of 
            virtual assistant services tailored to your needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-2xl p-8 card-hover">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                    <span className="text-primary font-semibold">{service.price}</span>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-sm font-medium text-dark hover:text-primary transition-colors"
                    >
                      Inquire <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
              Pricing <span className="gradient-text">Packages</span>
            </h2>
            <p className="text-gray-600">
              Choose the plan that fits your needs. All plans include dedicated support 
              and can be customized.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* On Demand */}
            <div className="bg-white rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-dark">On Demand VA</h3>
                  <p className="text-sm text-gray-500">Flexible hourly packages</p>
                </div>
              </div>

              <div className="space-y-4">
                {onDemandPlans.map((plan, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <div className="font-semibold text-dark">{plan.name}</div>
                      <div className="text-sm text-gray-500">{plan.users}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">IDR {plan.price}</div>
                      <div className="text-xs text-gray-500">/{plan.period}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dedicated */}
            <div className="bg-white rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-dark">Dedicated VA</h3>
                  <p className="text-sm text-gray-500">Full-time support</p>
                </div>
              </div>

              <div className="space-y-4">
                {dedicatedPlans.map((plan, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <div className="font-semibold text-dark">{plan.name}</div>
                      <div className="text-sm text-gray-500">{plan.users}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">IDR {plan.price}</div>
                      <div className="text-xs text-gray-500">/{plan.period}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-dark transition-colors"
            >
              Get a Custom Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}