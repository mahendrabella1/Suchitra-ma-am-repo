import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', path: '/' },
    { 
      name: 'Services', 
      path: '/services',
      dropdown: [
        { name: 'Executive Leadership', path: '/services/executive-leadership' },
        { name: 'Stress Management & Resilience', path: '/services/stress-management' },
        { name: 'Executive Presence & Influence', path: '/services/leadership-presence' },
        { name: 'High-Performance Team Coaching', path: '/services/team-performance' },
        { name: 'Executive Communication Mastery', path: '/services/executive-communication' },
        { name: 'Career Transition & Growth', path: '/services/career-transition' },
        { name: 'Personal Development', path: '/services/personal-development' },
        { name: 'Change Management', path: '/services/change-management' }
      ]
    },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];


  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ?
      'bg-white/95 backdrop-blur-md shadow-lg' :
      'bg-transparent'}`
      }>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img
              src="https://customer-assets.emergentagent.com/job_9bfd9fcf-7b19-4298-8f7f-0d8f04ff61fd/artifacts/f1bcc2db_CoachPer-Logo.png"
              alt="CoachPer"
              className="h-12 w-auto transition-transform duration-300 group-hover:scale-105" />

          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 !py-[5px] !px-[5px] !gap-[30px]">
            {navigation.map((item) =>
            item.dropdown ?
            <div
              key={item.name}
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}>

                  <button className="flex items-center space-x-1 text-gray-700 hover:text-[#B8860B] font-medium transition-colors duration-200">
                    <span>{item.name}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  {isServicesOpen &&
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                      {item.dropdown.map((subItem) =>
                <Link
                  key={subItem.path}
                  to={subItem.path}
                  className="block px-4 py-3 text-gray-700 hover:bg-[#FFF8E7] hover:text-[#B8860B] transition-colors duration-200">

                          {subItem.name}
                        </Link>
                )}
                    </div>
              }
                </div> :

            <Link
              key={item.name}
              to={item.path}
              className={`text-gray-700 hover:text-[#B8860B] font-medium transition-colors duration-200 ${
              location.pathname === item.path ? 'text-[#B8860B]' : ''}`
              }>

                  {item.name}
                </Link>

            )}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link to="/contact">
              <Button className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-white hover:from-[#B8860B] hover:to-[#9A7509] shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                Book Discovery Call
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-200">

            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen &&
        <div className="lg:hidden py-4 border-t border-gray-100 animate-in fade-in slide-in-from-top duration-200">
            {navigation.map((item) =>
          <div key={item.name}>
                {item.dropdown ?
            <div className="py-2">
                    <div className="px-4 py-2 text-gray-900 font-medium">{item.name}</div>
                    {item.dropdown.map((subItem) =>
              <Link
                key={subItem.path}
                to={subItem.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-8 py-2 text-gray-600 hover:bg-[#FFF8E7] hover:text-[#B8860B] transition-colors duration-200">

                        {subItem.name}
                      </Link>
              )}
                  </div> :

            <Link
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-3 text-gray-700 hover:bg-[#FFF8E7] hover:text-[#B8860B] transition-colors duration-200 ${
              location.pathname === item.path ? 'bg-[#FFF8E7] text-[#B8860B]' : ''}`
              }>

                    {item.name}
                  </Link>
            }
              </div>
          )}
            <div className="px-4 pt-4">
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-white hover:from-[#B8860B] hover:to-[#9A7509]">
                  Book Discovery Call
                </Button>
              </Link>
            </div>
          </div>
        }
      </nav>
    </header>);

};