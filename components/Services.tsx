'use client';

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
  ArrowRight
} from 'lucide-react';

const services = [
  {
    icon: UserCheck,
    title: 'Personal Assistant',
    description: 'Your dedicated right hand for daily tasks. We simplify your routine and assist with lifestyle management.',
    features: ['Schedule management', 'Email handling', 'Personal errands'],
  },
  {
    icon: Briefcase,
    title: 'Executive Administration',
    description: 'Professional secretarial support to keep your company organized and running at full function.',
    features: ['Document preparation', 'Meeting coordination', 'Office management'],
  },
  {
    icon: Plane,
    title: 'Travel Management',
    description: 'Complete travel planning from hotels to itineraries. Enjoy hassle-free business and leisure trips.',
    features: ['Itinerary planning', 'Hotel bookings', 'Transport arrangement'],
  },
  {
    icon: Megaphone,
    title: 'Marketing & Advertising',
    description: 'Strategic marketing support to maximize profits and develop effective sales strategies.',
    features: ['Campaign planning', 'Market research', 'Brand development'],
  },
  {
    icon: Share2,
    title: 'Social Media Management',
    description: 'Complete social media strategy implementation to increase brand awareness and engagement.',
    features: ['Content creation', 'Post scheduling', 'Engagement monitoring'],
  },
  {
    icon: Search,
    title: 'Research & Data Entry',
    description: 'Accurate data handling and business research to support your decision-making process.',
    features: ['Market research', 'Data analysis', 'Report generation'],
  },
  {
    icon: Calendar,
    title: 'Event Planning',
    description: 'Professional event coordination from preparation to execution for seamless experiences.',
    features: ['Venue selection', 'Vendor coordination', 'On-site management'],
  },
  {
    icon: Scale,
    title: 'Legal Consultant',
    description: 'Business legal advisory on regulations, contracts, and compliance matters at affordable rates.',
    features: ['Contract review', 'Legal research', 'Compliance advice'],
  },
  {
    icon: FolderKanban,
    title: 'Project Support',
    description: 'Dynamic assistance for project control, monitoring schedules, and miscellaneous work.',
    features: ['Project tracking', 'Timeline management', 'Status reporting'],
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4">
            Virtual Assistant Services<br />
            <span className="gradient-text">You Can Trust</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Comprehensive business support solutions tailored to your unique needs. 
            From personal assistance to enterprise solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-300 card-hover group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-dark transition-colors"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}