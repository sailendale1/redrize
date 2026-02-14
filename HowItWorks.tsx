import React from 'react';
import { motion } from 'motion/react';
import { Phone, Search, Rocket, TrendingUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const steps = [
  { icon: Phone, key: 'step1', color: 'from-rose-500 to-pink-500' },
  { icon: Search, key: 'step2', color: 'from-orange-500 to-red-500' },
  { icon: Rocket, key: 'step3', color: 'from-purple-500 to-indigo-500' },
  { icon: TrendingUp, key: 'step4', color: 'from-blue-500 to-cyan-500' },
];

export const HowItWorks = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('howItWorks.title')}
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            {t('howItWorks.subtitle')}
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-rose-200 via-orange-200 to-blue-200 -z-10" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-gradient-to-br from-rose-600 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg z-10">
                  {index + 1}
                </div>

                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {t(`howItWorks.${step.key}.title`)}
                  </h3>

                  <p className="text-gray-600">
                    {t(`howItWorks.${step.key}.desc`)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gradient-to-br from-rose-600 to-orange-600 rounded-2xl p-8 sm:p-12 text-white"
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready to Start Your Growth Journey?
          </h3>
          <p className="text-lg text-rose-100 mb-6 max-w-2xl mx-auto">
            Book a free consultation call and let's discuss how we can help you achieve your goals
          </p>
          <button
            onClick={() => window.open('https://forms.gle/Gg48Er5tzNh6ngoU8', '_blank')}
            className="bg-white text-rose-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Book Your Free Call Now
          </button>
        </motion.div>
      </div>
    </section>
  );
};
