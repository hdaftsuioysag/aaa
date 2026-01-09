import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Monitor } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Monitor className="h-8 w-8 text-blue-500" />
              <span className="font-bold text-2xl tracking-tight">PC Brickell LLC</span>
            </div>
            <p className="text-slate-400 max-w-xs leading-relaxed">
              Your trusted partner for IT support and computer services in Miami. We bring technology solutions to your doorstep.
            </p>
            <div className="flex space-x-5 pt-2">
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-pink-400 transition-colors">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-500 transition-colors">
                <span className="sr-only">LinkedIn</span>
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase border-b border-slate-800 pb-2 mb-4 inline-block">Services</h3>
            <ul className="space-y-3">
              <li><a href="#services" className="text-base text-slate-400 hover:text-white transition-colors">Computer Repair</a></li>
              <li><a href="#services" className="text-base text-slate-400 hover:text-white transition-colors">Network Setup</a></li>
              <li><a href="#services" className="text-base text-slate-400 hover:text-white transition-colors">Data Recovery</a></li>
              <li><a href="#services" className="text-base text-slate-400 hover:text-white transition-colors">Cybersecurity</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase border-b border-slate-800 pb-2 mb-4 inline-block">Company</h3>
            <ul className="space-y-3">
              <li><a href="#about" className="text-base text-slate-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-base text-slate-400 hover:text-white transition-colors">Contact Support</a></li>
              <li><a href="#" className="text-base text-slate-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-base text-slate-400 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500 text-center md:text-left">
            &copy; {new Date().getFullYear()} PC Brickell LLC. All rights reserved.
          </p>
          <p className="text-sm text-slate-600">
            Designed for Excellence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;