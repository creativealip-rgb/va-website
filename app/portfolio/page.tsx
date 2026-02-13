import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Briefcase, TrendingUp, Clock, Users, ArrowRight, Star } from 'lucide-react';

const caseStudies = [
  {
    client: 'Tech Startup',
    industry: 'Technology',
    location: 'Singapore',
    challenge: 'Founder was spending 60% of time on admin tasks instead of product development.',
    solution: 'Provided 40 hours/month dedicated VA support for admin, scheduling, and customer service.',
    results: [
      'Saved 40 hours/month for founder',
      '90% faster email response time',
      '3x improvement in customer satisfaction',
    ],
    icon: TrendingUp,
  },
  {
    client: 'E-commerce Business',
    industry: 'Retail',
    location: 'Australia',
    challenge: 'Overwhelmed with order processing, customer inquiries, and social media management.',
    solution: 'Deployed dedicated VA for order management and social media support.',
    results: [
      '50% reduction in response time',
      '200% increase in social engagement',
      'Zero missed orders in 6 months',
    ],
    icon: Briefcase,
  },
  {
    client: 'Consulting Firm',
    industry: 'Professional Services',
    location: 'Germany',
    challenge: 'Partners traveling constantly, needed reliable travel and schedule coordination.',
    solution: '24/7 travel management and executive administration support.',
    results: [
      '100% on-time travel arrangements',
      '30% reduction in travel costs',
      'Seamless multi-timezone coordination',
    ],
    icon: Clock,
  },
  {
    client: 'Marketing Agency',
    industry: 'Marketing',
    location: 'Canada',
    challenge: 'Small team struggling with research, reporting, and content coordination.',
    solution: 'Research and data entry support plus content management assistance.',
    results: [
      '5x faster research turnaround',
      'Weekly reports delivered on time',
      '40% more content published',
    ],
    icon: Users,
  },
];

const testimonials = [
  {
    quote: 'The best investment we made this year. Our VA has become an integral part of our team.',
    author: 'Sarah Chen',
    role: 'CEO, TechVenture SG',
    rating: 5,
  },
  {
    quote: 'Professional, reliable, and incredibly efficient. Highly recommended!',
    author: 'Michael Torres',
    role: 'Founder, GrowthLabs AU',
    rating: 5,
  },
  {
    quote: 'They understand our business needs perfectly. A true partner in success.',
    author: 'Emma Wilson',
    role: 'Director, ConsultCo UK',
    rating: 5,
  },
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-dark via-primary to-secondary">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-white">Portfolio</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Client Success<br />
            <span className="text-accent">Stories</span>
          </h1>
          <p className="text-white/80 text-lg max-w-3xl mx-auto">
            Discover how we have helped businesses around the world streamline operations, 
            save time, and achieve their goals.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
              Case <span className="gradient-text">Studies</span>
            </h2>
            <p className="text-gray-600">
              Real results from real clients across different industries
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => {
              const Icon = study.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-2xl p-8 card-hover">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-dark">{study.client}</h3>
                        <p className="text-sm text-gray-500">{study.industry} · {study.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">Challenge:</h4>
                      <p className="text-gray-600 text-sm">{study.challenge}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">Solution:</h4>
                      <p className="text-gray-600 text-sm">{study.solution}</p>
                    </div>

                    <div className="bg-white rounded-xl p-4">
                      <h4 className="text-sm font-semibold text-primary mb-2">Results:</h4>
                      <ul className="space-y-1">
                        {study.results.map((result, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results Stats */}
      <section className="section-padding bg-gradient-to-r from-primary to-secondary">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl sm:text-5xl font-bold mb-2">500+</div>
              <div className="text-white/80">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold mb-2">98%</div>
              <div className="text-white/80">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold mb-2">50K+</div>
              <div className="text-white/80">Hours Saved</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold mb-2">25+</div>
              <div className="text-white/80">Countries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
              Client <span className="gradient-text">Feedback</span>
            </h2>
            <p className="text-gray-600">
              Hear from businesses that have transformed their operations with our help
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 card-hover">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <div className="font-semibold text-dark">{testimonial.author}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
              Industries We <span className="gradient-text">Serve</span>
            </h2>
            <p className="text-gray-600">
              We have experience working across diverse industries
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              'Technology',
              'E-commerce',
              'Consulting',
              'Healthcare',
              'Real Estate',
              'Finance',
              'Marketing',
              'Education',
            ].map((industry, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center hover:bg-primary hover:text-white transition-colors group">
                <div className="font-semibold text-dark group-hover:text-white">{industry}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}