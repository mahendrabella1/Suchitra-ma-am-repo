import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Linkedin, MessageCircle } from 'lucide-react';
import { contactInfo } from '../data/mock';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: 'Executive Leadership', path: '/services/executive-leadership' },
      { name: 'Stress Management', path: '/services/stress-management' },
      { name: 'Executive Presence', path: '/services/leadership-presence' },
      { name: 'Team Coaching', path: '/services/team-performance' },
      { name: 'Career Transition', path: '/services/career-transition' },
      { name: 'Personal Development', path: '/services/personal-development' }
    ],
    company: [
      { name: 'About', path: '/about' },
      { name: 'Blog', path: '/blog' },
      { name: 'Contact', path: '/contact' }
    ]
  };

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_9bfd9fcf-7b19-4298-8f7f-0d8f04ff61fd/artifacts/f1bcc2db_CoachPer-Logo.png" 
                alt="CoachPer" 
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-gray-600 mb-6 max-w-md leading-relaxed">
              Transform pressure into peak performance with the High-Impact Leadership System™. 
              Empowering executives and leaders to regain clarity, confidence, and influence.
            </p>
            <div className="flex items-center space-x-4">
              <a 
                href={`mailto:${contactInfo.email}`}
                className="p-2 rounded-full bg-[#FFF8E7] text-[#B8860B] hover:bg-[#B8860B] hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a 
                href={`https://wa.me/${contactInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-[#FFF8E7] text-[#B8860B] hover:bg-[#25D366] hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-[#FFF8E7] text-[#B8860B] hover:bg-[#0A66C2] hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path}
                    className="text-gray-600 hover:text-[#B8860B] transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path}
                    className="text-gray-600 hover:text-[#B8860B] transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">
              © {currentYear} CoachPer. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <a href={`tel:${contactInfo.phone}`} className="text-gray-600 hover:text-[#B8860B] transition-colors duration-200 flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>{contactInfo.phone}</span>
              </a>
              <a href={`mailto:${contactInfo.email}`} className="text-gray-600 hover:text-[#B8860B] transition-colors duration-200">
                {contactInfo.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
