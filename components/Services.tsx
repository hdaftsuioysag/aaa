import React from 'react';
import { Wrench, Network, Shield, Cpu, Server, Laptop } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Computer Repair',
      description: 'Comprehensive diagnostics and repair for PCs, Laptops, and Macs. We fix hardware issues, broken screens, and software glitches.',
      icon: Wrench,
    },
    {
      title: 'Network Solutions',
      description: 'Professional WiFi installation, router configuration, and secure network setup customized for homes and offices.',
      icon: Network,
    },
    {
      title: 'Cybersecurity',
      description: 'Robust virus removal, malware protection, and security audits to safeguard your sensitive personal and business data.',
      icon: Shield,
    },
    {
      title: 'Custom Builds',
      description: 'High-performance custom PC builds tailored for gaming, professional workstations, or specialized industrial requirements.',
      icon: Cpu,
    },
    {
      title: 'Data Recovery',
      description: 'Advanced data recovery services to retrieve lost files from failed hard drives, SSDs, and accidental deletions.',
      icon: Server,
    },
    {
      title: 'IT Consulting',
      description: 'Strategic technology advice to optimize your workflow, upgrade infrastructure, and plan for future growth.',
      icon: Laptop,
    },
  ];

  return (
    <div id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-bold text-blue-600 tracking-wide uppercase">What We Do</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Professional IT Services
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            From quick fixes to complex infrastructure, we have the expertise to handle your technology needs.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="group relative bg-slate-50 rounded-2xl p-6 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-blue-100">
                <div className="absolute -top-6 left-6">
                  <span className="inline-flex items-center justify-center p-4 bg-blue-600 rounded-xl shadow-lg group-hover:bg-blue-700 transition-colors">
                    <service.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="mt-4 text-base text-slate-500 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;