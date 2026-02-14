import React from 'react';
import { motion } from 'motion/react';
import {
  Target,
  UserPlus,
  Instagram,
  Search,
  Handshake,
  BarChart3,
  ShoppingCart,
  Zap,
  Award,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const services = [
  { icon: Target, key: 'planning', color: 'from-rose-500 to-pink-500' },
  { icon: UserPlus, key: 'onboarding', color: 'from-orange-500 to-red-500' },
  { icon: Instagram, key: 'promotions', color: 'from-purple-500 to-indigo-500' },
  { icon: Search, key: 'discovery', color: 'from-blue-500 to-cyan-500' },
  { icon: Handshake, key: 'matchmaking', color: 'from-teal-500 to-green-500' },
  { icon: BarChart3, key: 'execution', color: 'from-yellow-500 to-orange-500' },
  { icon: ShoppingCart, key: 'funnel', color: 'from-pink-500 to-rose-500' },
  { icon: Zap, key: 'leads', color: 'from-violet-500 to-purple-500' },
  { icon: Award, key: 'consulting', color: 'from-red-500 to-rose-500' },
];

export const Services = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-white px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('services.title')}
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {t(`services.${service.key}`)}
                    </h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-6">
            Want to discuss a custom solution for your business?
          </p>
          <button
            onClick={() => window.open('https://forms.gle/Gg48Er5tzNh6ngoU8', '_blank')}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-700 hover:to-orange-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <Zap className="w-5 h-5" />
            Book a Strategy Call
          </button>
        </motion.div>
      </div>
    </section>
  );
};
