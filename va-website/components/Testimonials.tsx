'use client';

import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Chris Li',
    role: 'Businessman',
    location: 'Malaysia',
    flag: '🇲🇾',
    content: 'Mimi was very proactive, highly reliable, resourceful and always ensured all taskings were handled professionally and timely. Virtual Assistant Indonesia has extensive network and will be an asset to any organisation that engages their service.',
    rating: 5,
  },
  {
    name: 'Catherine Lang',
    role: 'Entrepreneur',
    location: 'Canada',
    flag: '🇨🇦',
    content: 'Finding a top-notch Virtual Assistant is not easy, yet she excels in management, customer service and other client-centered roles. She is creative, punctual and very good in written and verbal communication. I will be happy to retain her service anytime soon.',
    rating: 5,
  },
  {
    name: 'P. Wee',
    role: 'Businessman',
    location: 'Malaysia',
    flag: '🇲🇾',
    content: 'Mimi was wonderfully committed to the job, and all the tasks assigned were performed up to expectations. She demonstrated great initiative to solve issues that came up, and was also very responsive to all my business needs and requests.',
    rating: 5,
  },
  {
    name: 'Monica Lee',
    role: 'GTG Wellness',
    location: 'South Korea',
    flag: '🇰🇷',
    content: 'Mimi from VAI always answers back quickly by Whatsapp and email. She organized many Zoom conference calls for me, arranged good schedules and wrote documents very well. Her kindness and understanding is 10 out of 10. Sincerely thank you so much!',
    rating: 5,
  },
  {
    name: 'James LC',
    role: 'Businessman',
    location: 'Germany',
    flag: '🇩🇪',
    content: 'My job required me to travel around the globe. Of all the VAs I have, Mimi is the best one. She is thoughtful, timely, very kind, reliable and resourceful. I do not need to explain too many details because she already understands everything! Outstanding!',
    rating: 5,
  },
  {
    name: 'William Giger',
    role: 'Executive',
    location: 'United Kingdom',
    flag: '🇬🇧',
    content: 'I have been giving tasks of private nature to Miss Mimi and she has done the work to my full satisfaction. All relevant information was there and everything was nicely summarized with clear steps. She acted very promptly. I can only recommend the offered services.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-gray-50">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4">
            What Our<br />
            <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Trusted by professionals and businesses across 25+ countries. 
            Here is what they have to say about our services.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-lg transition-all duration-300 card-hover"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                  <Quote className="w-5 h-5 text-white" />
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.content}"</p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-xl font-bold text-primary"
                >
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-dark">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role} · {testimonial.flag} {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-primary mb-1">4.9/5</div>
            <div className="text-gray-500 text-sm">Average Rating</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-1">500+</div>
            <div className="text-gray-500 text-sm">Happy Clients</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-1">25+</div>
            <div className="text-gray-500 text-sm">Countries Served</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-1">98%</div>
            <div className="text-gray-500 text-sm">Client Retention</div>
          </div>
        </div>
      </div>
    </section>
  );
}