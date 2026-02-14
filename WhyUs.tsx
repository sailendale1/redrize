import React from 'react';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Eye, Target, Handshake } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const reasons = [
  { icon: Heart, key: 'point1', color: 'from-rose-500 to-pink-500' },
  { icon: MessageCircle, key: 'point2', color: 'from-blue-500 to-cyan-500' },
  { icon: Eye, key: 'point3', color: 'from-purple-500 to-indigo-500' },
  { icon: Target, key: 'point4', color: 'from-orange-500 to-red-500' },
  { icon: Handshake, key: 'point5', color: 'from-green-500 to-emerald-500' },
];

export const WhyUs = () => {
  const { t } = useLanguage();

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-gradient-to-br from-rose-50 via-orange-50 to-pink-50 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('whyUs.title')}
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            {t('whyUs.subtitle')}
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${reason.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 leading-snug">
                  {t(`whyUs.${reason.key}`)}
                </h3>
              </motion.div>
            );
          })}

          {/* Special Card - Different Layout */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="md:col-span-2 lg:col-span-1 bg-gradient-to-br from-rose-600 to-orange-600 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-white"
          >
            <div className="text-5xl font-bold mb-2">70+</div>
            <p className="text-xl font-semibold mb-2">Happy Clients</p>
            <p className="text-rose-100">
              Creators, Founders, and Businesses trust us for genuine growth and support
            </p>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-rose-600 mb-2">100%</div>
              <div className="text-sm text-gray-600">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-rose-600 mb-2">24/7</div>
              <div className="text-sm text-gray-600">Support Available</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-rose-600 mb-2">₹50L+</div>
              <div className="text-sm text-gray-600">Creator Earnings</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-rose-600 mb-2">500+</div>
              <div className="text-sm text-gray-600">Brand Deals</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
