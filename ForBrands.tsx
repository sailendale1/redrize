import React from 'react';
import { motion } from 'motion/react';
import { Users, Target, Shield, TrendingUp, Building2, CheckCircle2, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';

const benefits = [
  { icon: Users, key: 'customers' },
  { icon: Target, key: 'reach' },
  { icon: Shield, key: 'trust' },
  { icon: TrendingUp, key: 'roi' },
  { icon: Building2, key: 'suitable' },
];

export const ForBrands = () => {
  const { t } = useLanguage();

  return (
    <section id="brands" className="py-16 sm:py-24 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1594003282610-fca29555a11d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMEluZGlhbiUyMGVudHJlcHJlbmV1ciUyMGJ1c2luZXNzJTIwb3duZXJ8ZW58MXx8fHwxNzcwMzc0NDEzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Business Growth"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -top-6 -right-6 bg-white rounded-xl shadow-xl p-6"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-rose-600 mb-1">5X</div>
                <div className="text-sm text-gray-600">Better ROI</div>
              </div>
            </motion.div>

            {/* Floating Clients Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">50+</div>
                  <div className="text-sm text-gray-600">Happy Brands</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {t('forBrands.title')}
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-8">
              {t('forBrands.subtitle')}
            </p>

            {/* Benefits */}
            <div className="bg-gradient-to-br from-rose-50 to-orange-50 rounded-2xl p-6 sm:p-8 mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-rose-600" />
                {t('forBrands.benefits.title')}
              </h3>
              <div className="space-y-4">
                {benefits.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-gray-800 font-medium">
                        {t(`forBrands.benefits.${item.key}`)}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Success Story */}
            <div className="bg-white border-l-4 border-rose-600 rounded-lg p-6 mb-8 shadow-md">
              <p className="text-gray-700 italic mb-3">
                "We increased our customer base by 300% in just 3 months through targeted influencer campaigns. The local reach was incredible!"
              </p>
              <p className="text-sm text-gray-600 font-medium">
                - Local Restaurant Chain, Pune
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => window.open('https://forms.gle/BrWadVCE4DWzgYkj8', '_blank')}
                size="lg"
                className="bg-rose-600 hover:bg-rose-700 text-white shadow-lg"
              >
                {t('forBrands.cta1')}
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={() => window.open('https://forms.gle/nmKZz9FaRBiqWc6L7', '_blank')}
                size="lg"
                variant="outline"
                className="border-2 border-rose-600 text-rose-600 hover:bg-rose-50"
              >
                {t('forBrands.cta2')}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
