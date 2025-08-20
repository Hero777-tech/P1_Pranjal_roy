'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Me', href: '#about' },
    { name: 'Skill', href: '#skills' },
    { name: 'Testimonial', href: '#testimonial' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex justify-between items-center h-20">
          <Link href="#home" className="text-3xl font-pacifico text-white">
            Pranjal Roy
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link key={item.name} href={item.href} className="text-white hover:text-orange-500 transition-colors">
                  {item.name}
              </Link>
            ))}
          </nav>
          <a href="/images/Dhaval.pdf" download className="hidden md:inline-block px-6 py-2 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition-all">
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;