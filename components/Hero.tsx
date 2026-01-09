import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-slate-900 pt-16 pb-32 overflow-hidden">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-20"
          src="https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&q=80&w=2070"
          alt="Modern office technology"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60" aria-hidden="true" />
      </div>
      
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
        <div className="lg:w-2/3">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            PC Brickell LLC
          </h1>
          <p className="mt-6 text-xl text-slate-300 max-w-3xl">
            Premier IT support and technology consulting in the heart of Brickell. We provide fast, reliable solutions for businesses and residents.
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:text-lg md:px-10 transition-transform hover:scale-105 shadow-lg shadow-blue-900/50"
            >
              Get a Quote
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-3 border border-slate-600 text-base font-medium rounded-md text-slate-200 bg-transparent hover:bg-slate-800 md:text-lg md:px-10 transition-colors"
            >
              Our Services
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 max-w-lg">
            {[
              'Expert Diagnostics',
              'Certified Technicians',
              'Fast Turnaround'
            ].map((item) => (
              <div key={item} className="flex items-center text-slate-300 font-medium">
                <CheckCircle className="flex-shrink-0 w-5 h-5 text-blue-500 mr-2" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;