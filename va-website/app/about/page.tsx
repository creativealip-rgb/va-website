import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle, Target, Eye, Heart, Award, Globe } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Client First',
      description: 'We prioritize our clients needs and go above and beyond to exceed expectations.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in every task we undertake.',
    },
    {
      icon: Globe,
      title: 'Global Mindset',
      description: 'We serve clients worldwide with cultural sensitivity and adaptability.',
    },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-dark via-primary to-secondary">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-white">About Us</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Your Trusted Partner in<br />
            <span className="text-accent">Business Excellence</span>
          </h1>
          <p className="text-white/80 text-lg max-w-3xl mx-auto">
            Since 2015, Virtual Assistant Indonesia has been providing world-class 
            administrative and business support services to clients across the globe.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-6">
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Virtual Assistant Indonesia was founded with a simple mission: to help 
                  business owners and professionals reclaim their time by providing 
                  exceptional virtual assistance services.
                </p>
                <p>
                  What started as a small operation serving local clients has grown into 
                  a trusted partner for businesses across 25+ countries. Our founder, Mimi, 
                  recognized the growing need for reliable, professional administrative 
                  support in an increasingly globalized business world.
                </p>
                <p>
                  Today, we are proud to have served over 500 clients, completed more than 
                  10,000 tasks, and saved our clients countless hours that they can now 
                  dedicate to growing their businesses and enjoying their lives.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-8">
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">9+</div>
                  <div className="text-sm text-gray-500">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">500+</div>
                  <div className="text-sm text-gray-500">Clients Served</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">25+</div>
                  <div className="text-sm text-gray-500">Countries</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 lg:p-12">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark mb-2">Our Mission</h3>
                      <p className="text-gray-600 text-sm">
                        To empower businesses and professionals by providing exceptional 
                        virtual assistance services that enable them to focus on what 
                        they do best.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Eye className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark mb-2">Our Vision</h3>
                      <p className="text-gray-600 text-sm">
                        To be the leading virtual assistant service provider in Southeast 
                        Asia, known for excellence, reliability, and transformative impact 
                        on our clients businesses.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
              Our Core <span className="gradient-text">Values</span>
            </h2>
            <p className="text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 text-center card-hover">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid gap-4">
                {[
                  'Professional and experienced virtual assistants',
                  'Flexible packages tailored to your needs',
                  '24/7 support across multiple time zones',
                  'Strict confidentiality and data security',
                  'Fluent in English and Indonesian',
                  'Quick turnaround times',
                  'Cost-effective solutions',
                  'No long-term contracts required',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-6">
                Why Choose<br />
                <span className="gradient-text">Virtual Assistant Indonesia?</span>
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We combine Indonesian hospitality with international professional standards. 
                Our team is dedicated to providing seamless support that feels like having 
                an in-house team member, but without the overhead costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}