import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Linkedin, Mail, Award, Clock, Globe } from 'lucide-react';

const teamMembers = [
  {
    name: 'Mimi',
    role: 'Founder & Lead VA',
    image: 'M',
    bio: 'Founder of Virtual Assistant Indonesia with 9+ years of experience. Expert in executive administration and client relations.',
    expertise: ['Executive Admin', 'Client Relations', 'Operations'],
    languages: ['English', 'Indonesian', 'Malay'],
    color: 'from-primary to-secondary',
  },
  {
    name: 'Sarah',
    role: 'Senior VA - Marketing',
    image: 'S',
    bio: 'Marketing specialist with expertise in social media management, content creation, and digital marketing campaigns.',
    expertise: ['Social Media', 'Content Creation', 'Marketing'],
    languages: ['English', 'Indonesian'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: 'Dewi',
    role: 'Senior VA - Travel & Events',
    image: 'D',
    bio: 'Travel and event planning expert with extensive network across Southeast Asia and beyond.',
    expertise: ['Travel Management', 'Event Planning', 'Logistics'],
    languages: ['English', 'Indonesian', 'Japanese'],
    color: 'from-green-500 to-teal-500',
  },
  {
    name: 'Rina',
    role: 'VA - Research & Data',
    image: 'R',
    bio: 'Detail-oriented researcher with background in data analysis and market research.',
    expertise: ['Data Entry', 'Research', 'Analysis'],
    languages: ['English', 'Indonesian'],
    color: 'from-orange-500 to-red-500',
  },
  {
    name: 'Ayu',
    role: 'VA - Legal & Admin',
    image: 'A',
    bio: 'Legal background with expertise in contract review, compliance, and administrative support.',
    expertise: ['Legal Support', 'Documentation', 'Compliance'],
    languages: ['English', 'Indonesian'],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    name: 'Budi',
    role: 'VA - Technical Support',
    image: 'B',
    bio: 'Tech-savvy VA specializing in CRM management, automation, and technical documentation.',
    expertise: ['CRM Management', 'Automation', 'Tech Support'],
    languages: ['English', 'Indonesian'],
    color: 'from-indigo-500 to-purple-500',
  },
];

export default function TeamPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-dark via-primary to-secondary">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-white">Our Team</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Meet Our<br />
            <span className="text-accent">Expert Team</span>
          </h1>
          <p className="text-white/80 text-lg max-w-3xl mx-auto">
            Our diverse team of professional virtual assistants brings together expertise 
            from various fields to serve you better.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
              Professional <span className="gradient-text">Virtual Assistants</span>
            </h2>
            <p className="text-gray-600">
              Each team member is carefully selected and trained to provide exceptional service
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden card-hover">
                <div className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                      {member.image}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-dark">{member.name}</h3>
                      <p className="text-primary font-medium">{member.role}</p>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">{member.bio}</p>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <Award className="w-4 h-4" />
                        <span>Expertise</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {member.expertise.map((skill, idx) => (
                          <span key={idx} className="bg-white text-xs font-medium text-gray-700 px-3 py-1 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <Globe className="w-4 h-4" />
                        <span>Languages</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {member.languages.map((lang, idx) => (
                          <span key={idx} className="bg-blue-50 text-xs font-medium text-primary px-3 py-1 rounded-full">
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white px-8 py-4 border-t border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>Available Now</span>
                  </div>
                  <div className="flex gap-2">
                    <a href="#" className="w-8 h-8 bg-gray-100 hover:bg-primary hover:text-white rounded-lg flex items-center justify-center transition-colors">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-8 h-8 bg-gray-100 hover:bg-primary hover:text-white rounded-lg flex items-center justify-center transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-6">
                Why Our Team<br />
                <span className="gradient-text">Stands Out</span>
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: 'Rigorous Selection',
                    description: 'Only 5% of applicants make it through our multi-stage selection process.',
                  },
                  {
                    title: 'Continuous Training',
                    description: 'Regular upskilling to stay current with industry best practices and tools.',
                  },
                  {
                    title: 'Multilingual Support',
                    description: 'Team members fluent in English, Indonesian, and other languages.',
                  },
                  {
                    title: 'Quality Assurance',
                    description: 'Dedicated QA process to ensure consistent, high-quality deliverables.',
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-dark mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-dark mb-6">Team Statistics</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Average Experience</span>
                    <span className="font-semibold text-dark">5+ Years</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full">
                    <div className="h-2 bg-primary rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Client Satisfaction</span>
                    <span className="font-semibold text-dark">98%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full">
                    <div className="h-2 bg-green-500 rounded-full" style={{ width: '98%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Task Completion Rate</span>
                    <span className="font-semibold text-dark">99.5%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full">
                    <div className="h-2 bg-secondary rounded-full" style={{ width: '99.5%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Response Time</span>
                    <span className="font-semibold text-dark">&lt; 1 Hour</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full">
                    <div className="h-2 bg-accent rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}