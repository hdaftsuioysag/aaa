import React from 'react';

const About: React.FC = () => {
  return (
    <div id="about" className="bg-slate-50 overflow-hidden">
      <div className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="hidden lg:block bg-slate-50 absolute top-0 bottom-0 left-3/4 w-screen" />
        <div className="mx-auto text-base max-w-prose lg:grid lg:grid-cols-2 lg:gap-8 lg:max-w-none">
          <div>
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">About Us</h2>
            <h3 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Your Local Tech Experts in Brickell
            </h3>
          </div>
        </div>
        <div className="mt-8 lg:grid lg:grid-cols-2 lg:gap-8">
          <div className="relative lg:row-start-1 lg:col-start-2">
            <svg
              className="hidden lg:block absolute top-0 right-0 -mt-20 -mr-20 block h-full w-48 text-slate-100 transform translate-x-1/2"
              fill="currentColor"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="50,0 100,0 50,100 0,100" />
            </svg>
            <div className="relative text-base mx-auto max-w-prose lg:max-w-none">
              <figure>
                <div className="aspect-w-12 aspect-h-7 lg:aspect-none">
                  <img
                    className="rounded-lg shadow-lg object-cover object-center w-full h-80"
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1740"
                    alt="Team working on computers"
                  />
                </div>
              </figure>
            </div>
          </div>
          <div className="mt-8 lg:mt-0">
            <div className="text-base max-w-prose mx-auto lg:max-w-none">
              <p className="text-lg text-slate-500">
                PC Brickell LLC was founded with a simple mission: to provide high-quality, transparent, and efficient IT support to the Brickell community. We understand that downtime costs money, and we are dedicated to getting your systems back online as quickly as possible.
              </p>
            </div>
            <div className="mt-5 prose prose-indigo text-slate-500 mx-auto lg:max-w-none lg:row-start-1 lg:col-start-1">
              <p>
                Whether you are a remote worker needing a reliable home office setup, a gamer looking for the ultimate rig, or a small business requiring managed IT services, our team of certified professionals is here to help.
              </p>
              <ul className="mt-8 space-y-4">
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">1</span>
                  <span className="ml-3 text-base text-slate-500">Over 10 years of industry experience.</span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">2</span>
                  <span className="ml-3 text-base text-slate-500">Locally owned and operated in Miami.</span>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">3</span>
                  <span className="ml-3 text-base text-slate-500">Transparent pricing with no hidden fees.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;