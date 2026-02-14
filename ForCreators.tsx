import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, Users, Award, BookOpen, TrendingUp, HeartHandshake, CheckCircle2, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';

const earnings = [
  { icon: Users, key: 'collab' },
  { icon: DollarSign, key: 'paid' },
  { icon: Award, key: 'affiliate' },
  { icon: BookOpen, key: 'course' },
  { icon: TrendingUp, key: 'brand' },
  { icon: HeartHandshake, key: 'support' },
];

const support = [
  { key: 'guidance' },
  { key: 'zero' },
  { key: 'collaboration' },
  { key: 'mentorship' },
];

export const ForCreators = () => {
  const { t } = useLanguage();

  return (
    <section id="creators" className="py-16 sm:py-24 bg-gradient-to-br from-rose-50 via-orange-50 to-pink-50 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {t('forCreators.title')}
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-8">
              {t('forCreators.subtitle')}
            </p>

            {/* Earnings Grid */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-rose-600" />
                {t('forCreators.earnings.title')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {earnings.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-br from-rose-50 to-orange-50 hover:shadow-md transition-shadow"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-gray-800 font-medium text-sm">
                        {t(`forCreators.earnings.${item.key}`)}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Support Points */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
                {t('forCreators.support.title')}
              </h3>
              <ul className="space-y-3">
                {support.map((item, index) => (
                  <motion.li
                    key={item.key}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-rose-600 flex-shrink-0" />
                    <span className="text-gray-700">
                      {t(`forCreators.support.${item.key}`)}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => window.open('https://forms.gle/uGBAmGEN5gAjgCeU8', '_blank')}
                size="lg"
                className="bg-rose-600 hover:bg-rose-700 text-white shadow-lg"
              >
                {t('forCreators.cta1')}
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={() => window.open('https://forms.gle/Gg48Er5tzNh6ngoU8', '_blank')}
                size="lg"
                variant="outline"
                className="border-2 border-rose-600 text-rose-600 hover:bg-rose-50"
              >
                {t('forCreators.cta2')}
              </Button>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGdyb3d0aCUyMGFuYWx5dGljcyUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzEwNzY4NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Content Creator Success"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Floating Achievement Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">₹2.5L</div>
                  <div className="text-sm text-gray-600">Average Creator Earnings</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};