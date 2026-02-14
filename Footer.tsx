import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';

export const Footer = () => {
  const { language, toggleLanguage, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-rose-400 mb-3">redroze.media</h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="flex gap-2">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-600 hover:border-rose-400 transition-colors text-sm"
              >
                <span className={language === 'en' ? 'text-rose-400' : 'text-gray-400'}>EN</span>
                <span className="text-gray-500">|</span>
                <span className={language === 'mr' ? 'text-rose-400' : 'text-gray-400'}>मराठी</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('creators')}
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                >
                  For Creators
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('brands')}
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                >
                  For Brands
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('why-us')}
                  className="text-gray-400 hover:text-rose-400 transition-colors"
                >
                  Why Choose Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4 text-rose-400" />
                <span className="text-sm">contact@redroze.media</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4 text-rose-400" />
                <span className="text-sm">+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4 text-rose-400" />
                <span className="text-sm">Maharashtra, India</span>
              </li>
            </ul>
          </div>

          {/* Social & CTA */}
          <div>
            <h4 className="text-lg font-bold mb-4">{t('footer.followUs')}</h4>
            <a
              href="https://www.instagram.com/redroze.media"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg transition-all mb-6"
            >
              <Instagram className="w-5 h-5" />
              <span>Instagram</span>
            </a>

            <div className="mt-6">
              <Button
                onClick={() => window.open('https://forms.gle/Gg48Er5tzNh6ngoU8', '_blank')}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white"
              >
                {t('nav.bookCall')}
              </Button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center sm:text-left">
              © 2026 redroze.media. All rights reserved.
            </p>

            {/* Scroll to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-gray-400 hover:text-rose-400 transition-colors text-sm group"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-500/10 to-orange-500/10 border border-rose-500/20 rounded-full px-6 py-2">
            <span className="text-2xl">🏆</span>
            <span className="text-sm text-gray-400">
              Trusted by 70+ Creators & Businesses
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
