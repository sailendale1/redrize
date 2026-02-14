import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';

export const Navigation = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xl sm:text-2xl font-bold text-rose-600 hover:text-rose-700 transition-colors"
          >
            redroze.media
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('creators')}
              className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
            >
              {t('nav.creators')}
            </button>
            <button
              onClick={() => scrollToSection('brands')}
              className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
            >
              {t('nav.brands')}
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
            >
              {t('nav.services')}
            </button>
            <button
              onClick={() => scrollToSection('why-us')}
              className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
            >
              {t('nav.whyUs')}
            </button>
          </div>

          {/* Language Switch & CTA */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-300 hover:border-rose-600 transition-colors text-sm font-medium"
            >
              <span className={language === 'en' ? 'text-rose-600' : 'text-gray-500'}>EN</span>
              <span className="text-gray-400">|</span>
              <span className={language === 'mr' ? 'text-rose-600' : 'text-gray-500'}>मराठी</span>
            </button>

            <Button
              onClick={() => window.open('https://forms.gle/Gg48Er5tzNh6ngoU8', '_blank')}
              className="hidden sm:flex bg-rose-600 hover:bg-rose-700 text-white"
              size="sm"
            >
              {t('nav.bookCall')}
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => scrollToSection('creators')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-colors font-medium"
            >
              {t('nav.creators')}
            </button>
            <button
              onClick={() => scrollToSection('brands')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-colors font-medium"
            >
              {t('nav.brands')}
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-colors font-medium"
            >
              {t('nav.services')}
            </button>
            <button
              onClick={() => scrollToSection('why-us')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-colors font-medium"
            >
              {t('nav.whyUs')}
            </button>
            <Button
              onClick={() => window.open('https://forms.gle/Gg48Er5tzNh6ngoU8', '_blank')}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white"
            >
              {t('nav.bookCall')}
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
