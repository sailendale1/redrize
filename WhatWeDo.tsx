import React from 'react';
import { motion } from 'motion/react';
import { Users, TrendingUp, Megaphone, GraduationCap, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const services = [
  {
    icon: Megaphone,
    key: 'influencer',
    gradient: 'from-rose-500 to-pink-500',
  },
  {
    icon: TrendingUp,
    key: 'creator',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Users,
    key: 'business',
    gradient: 'from-purple-500 to-indigo-500',
  },
  {
    icon: GraduationCap,
    key: 'course',
    gradient: 'from-blue-500 to-cyan-500',
  },
];

export const WhatWeDo = () => {
  const { t } = useLanguage();

  return (
    <section id="what-we-do" className="py-16 sm:py-24 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('whatWeDo.title')}
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            {t('whatWeDo.subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 sm:p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >
                {/* Icon */}
                <div className={`w-14 h-14 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {t(`whatWeDo.${service.key}.title`)}
                </h3>

                {/* Points */}
                <ul className="space-y-2">
                  {[1, 2, 3].map((num) => (
                    <li key={num} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle2 className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">
                        {t(`whatWeDo.${service.key}.point${num}`)}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
