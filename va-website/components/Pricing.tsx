'use client';

import Link from 'next/link';
import { Check, Clock, Users, ArrowRight } from 'lucide-react';

const onDemandPlans = [
  {
    name: '5 Hours',
    description: 'Perfect for individuals',
    price: '750K',
    priceIdr: 'IDR',
    period: '/month',
    features: [
      '5 hours of VA support',
      'Single user access',
      'Email support',
      'Small tasks & errands',
      'Personal project assistance',
    ],
    popular: false,
  },
  {
    name: '12 Hours',
    description: 'Executive support',
    price: '1.8M',
    priceIdr: 'IDR',
    period: '/month',
    features: [
      '12 hours of VA support',
      'Single user access',
      'Priority email support',
      'Business task handling',
      'Calendar management',
    ],
    popular: true,
  },
  {
    name: '24 Hours',
    description: 'Next level support',
    price: '3.5M',
    priceIdr: 'IDR',
    period: '/month',
    features: [
      '24 hours of VA support',
      'Single user access',
      'WhatsApp support',
      'Day-to-day operations',
      'Project assistance',
    ],
    popular: false,
  },
];

const dedicatedPlans = [
  {
    name: '40 Hours',
    description: 'Maximize productivity',
    price: '5.8M',
    priceIdr: 'IDR',
    period: '/month',
    features: [
      '40 hours of VA support',
      'Up to 3 team users',
      'Dedicated VA assigned',
      'Small team collaboration',
      'Business operations',
    ],
    popular: false,
  },
  {
    name: '60 Hours',
    description: 'Optimal solution',
    price: '8.5M',
    priceIdr: 'IDR',
    period: '/month',
    features: [
      '60 hours of VA support',
      'Up to 6 team users',
      'Dedicated VA assigned',
      'Team goal support',
      'Project management',
    ],
    popular: true,
  },
  {
    name: '100 Hours',
    description: 'Comprehensive assistance',
    price: '13.5M',
    priceIdr: 'IDR',
    period: '/month',
    features: [
      '100 hours of VA support',
      'Full department access',
      'Senior VA assigned',
      'Enterprise solutions',
      'Strategic support',
    ],
    popular: false,
  },
];

function PricingCard({ plan }: { plan: typeof onDemandPlans[0] }) {
  return (
    <div
      className={`relative rounded-2xl p-6 lg:p-8 transition-all duration-300 ${
        plan.popular
          ? 'bg-gradient-to-br from-primary to-secondary text-white scale-105 shadow-xl shadow-primary/30'
          : 'bg-white text-dark hover:shadow-xl card-hover'
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-bold px-4 py-1 rounded-full">
          MOST POPULAR
        </div>
      )}

      <div className="mb-6">
        <h3 className={`text-xl font-bold mb-1 ${plan.popular ? 'text-white' : 'text-dark'}`}>
          {plan.name}
        </h3>
        <p className={`text-sm ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>
          {plan.description}
        </p>
      </div>

      <div className="mb-6">
        <span className={`text-sm ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>{plan.priceIdr} </span>
        <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-dark'}`}>{plan.price}</span>
        <span className={`text-sm ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>{plan.period}</span>
      </div>

      <ul className="space-y-3 mb-8">
        {plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
              plan.popular ? 'bg-white/20' : 'bg-green-100'
            }`}>
              <Check className={`w-3 h-3 ${plan.popular ? 'text-white' : 'text-green-600'}`} />
            </div>
            <span className={`text-sm ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className={`block text-center py-3 rounded-xl font-semibold transition-all ${
          plan.popular
            ? 'bg-white text-primary hover:bg-gray-100'
            : 'bg-primary text-white hover:bg-primary-dark'
        }`}
      >
        Get Started
      </Link>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            Pricing Plans
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4">
            Flexible Packages for<br />
            <span className="gradient-text">Every Need</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Choose the perfect plan for your business. From on-demand hourly packages 
            to dedicated virtual assistant solutions.
          </p>
        </div>

        {/* On Demand Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-dark">On Demand VA</h3>
              <p className="text-gray-500">Hourly packages for small tasks and individuals</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {onDemandPlans.map((plan, index) => (
              <PricingCard key={index} plan={plan} />
            ))}
          </div>
        </div>

        {/* Dedicated Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-dark">Dedicated VA</h3>
              <p className="text-gray-500">Full-time support for teams and businesses</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {dedicatedPlans.map((plan, index) => (
              <PricingCard key={index} plan={plan} />
            ))}
          </div>
        </div>

        {/* Enterprise CTA */}
        <div className="bg-gray-50 rounded-2xl p-8 text-center">
          <h4 className="text-xl font-bold text-dark mb-2">Need a custom solution?</h4>
          <p className="text-gray-600 mb-6">Contact us for enterprise packages tailored to your specific requirements.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            Contact Sales <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}