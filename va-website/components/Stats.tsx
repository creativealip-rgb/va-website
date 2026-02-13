'use client';

import { useEffect, useState } from 'react';

export default function Stats() {
  const [counts, setCounts] = useState({
    clients: 0,
    tasks: 0,
    hours: 0,
    countries: 0,
  });

  const targets = {
    clients: 500,
    tasks: 10000,
    hours: 50000,
    countries: 25,
  };

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        clients: Math.round(targets.clients * easeOut),
        tasks: Math.round(targets.tasks * easeOut),
        hours: Math.round(targets.hours * easeOut),
        countries: Math.round(targets.countries * easeOut),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    { value: counts.clients, suffix: '+', label: 'Happy Clients' },
    { value: counts.tasks.toLocaleString(), suffix: '+', label: 'Tasks Completed' },
    { value: counts.hours.toLocaleString(), suffix: '+', label: 'Hours Saved' },
    { value: counts.countries, suffix: '+', label: 'Countries Served' },
  ];

  return (
    <section className="bg-gradient-to-r from-primary to-secondary py-16">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center text-white">
              <div className="text-4xl sm:text-5xl font-bold mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-white/80 text-sm sm:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}