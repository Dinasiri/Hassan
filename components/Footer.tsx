
import React from 'react';
import { Mail, MessageCircle, Linkedin, Globe, Briefcase } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <a href="#" onClick={scrollToTop} className="flex items-center gap-2 mb-6 group w-fit">
              <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-700 transition-colors">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">Hassan Osman</span>
            </a>
            <p className="max-w-sm text-base leading-relaxed text-slate-400">
              A dedicated professional providing reliable administrative, data management, and customer support solutions to help your business thrive in the digital landscape.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="hover:text-blue-400 transition-colors">About Me</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#skills" className="hover:text-blue-400 transition-colors">Skills & Expertise</a></li>
              <li><a href="#gallery" className="hover:text-blue-400 transition-colors">Portfolio</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                <a href="mailto:dinasiriosman1805@gmail.com" className="hover:text-white transition-colors break-all">dinasiriosman1805@gmail.com</a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <span>+254 724 465 463</span>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-slate-500 flex-shrink-0 mt-1" />
                <span>Remote / International</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-4">
            <a href="mailto:dinasiriosman1805@gmail.com" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm">
              <Mail className="w-5 h-5" />
            </a>
            <a href="https://wa.me/254724465463" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all shadow-sm">
              <MessageCircle className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-800 hover:text-white transition-all shadow-sm">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          <div className="flex flex-col md:items-end gap-2">
            <p className="text-sm font-medium">© {new Date().getFullYear()} Hassan Osman | All Rights Reserved</p>
            <div className="flex gap-6 text-xs uppercase tracking-widest font-bold opacity-60">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
