
import React from 'react';
import { ShieldCheck, Zap, MessageSquare, Clock, Users } from 'lucide-react';

const reasons = [
  {
    icon: <Zap />,
    title: 'Strong attention to detail',
    description: 'Accuracy is my top priority. I ensure every task is error-free.'
  },
  {
    icon: <Clock />,
    title: 'On-time delivery',
    description: 'Reliable and consistent. Deadlines are non-negotiable for me.'
  },
  {
    icon: <MessageSquare />,
    title: 'Professional communication',
    description: 'Clear, concise, and professional updates on all projects.'
  },
  {
    icon: <ShieldCheck />,
    title: 'Confidential and reliable',
    description: 'Your data and business information are treated with strict privacy.'
  },
  {
    icon: <Users />,
    title: 'Client-focused service',
    description: 'My goal is your success. I adapt to your specific workflow.'
  }
];

const WhyChooseMe: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex items-center gap-16">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Why Me?</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-8 leading-tight">
              A Dedicated Partner You Can Trust With Your Business
            </h3>
            <div className="space-y-8">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center transition-all group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-6 group-hover:scale-110 shadow-sm">
                    {React.cloneElement(reason.icon as React.ReactElement, { size: 24 })}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{reason.title}</h4>
                    <p className="text-slate-600 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 bg-blue-600 rounded-[3rem] overflow-hidden shadow-2xl rotate-2 transform translate-x-4">
              <img 
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800" 
                alt="Detailed work team collaboration" 
                className="w-full h-full object-cover opacity-90 -rotate-2 scale-110"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-100 rounded-full -z-10 animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-slate-100 rounded-[3rem] -z-10 rotate-12"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;
