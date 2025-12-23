import { useState } from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small restaurants or bakeries',
      icon: 'bakery_dining',
      monthlyPrice: '₹999',
      yearlyPrice: '₹9,990',
      yearlyDiscount: '2 months free',
      features: [
        'Up to 5 users',
        'Basic POS billing',
        'Inventory management',
        'Basic reports',
        'Email support',
        'Mobile app access',
      ],
      popular: false,
      color: 'from-blue-600 to-blue-800',
    },
    {
      name: 'Professional',
      description: 'Most popular for growing businesses',
      icon: 'hotel',
      monthlyPrice: '₹2,499',
      yearlyPrice: '₹24,990',
      yearlyDiscount: '2 months free',
      features: [
        'Up to 15 users',
        'Hotel room management',
        'Restaurant KOT system',
        'Advanced inventory',
        'Priority support',
        'Custom reports',
        'WhatsApp integration',
        'Multiple locations',
      ],
      popular: true,
      color: 'from-primary to-goldHover',
    },
    {
      name: 'Enterprise',
      description: 'For large hotels and restaurant chains',
      icon: 'apartment',
      monthlyPrice: '₹4,999',
      yearlyPrice: '₹49,990',
      yearlyDiscount: '2 months free',
      features: [
        'Unlimited users',
        'Full hotel management',
        'Multi-property support',
        'Advanced analytics',
        '24/7 phone support',
        'Dedicated account manager',
        'Custom integrations',
        'On-premise deployment option',
        'Training & onboarding',
      ],
      popular: false,
      color: 'from-purple-600 to-purple-800',
    },
  ];

  const handleLoginHotel = () => {
    alert('Redirecting to Hotel Login...');
  };

  const handleLoginRestaurant = () => {
    alert('Redirecting to Restaurant Login...');
  };

  return (
    <div className="pt-16 bg-white">
      <section className="py-20 bg-gradient-to-br from-accent via-white to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6 border border-primary/20">
              <span className="material-symbols-outlined text-sm align-middle mr-1">payments</span>
              Simple Pricing
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary mb-6">
              Choose the Perfect Plan for Your Business
            </h1>
            <p className="text-xl text-lightText max-w-3xl mx-auto leading-relaxed mb-8">
              Transparent pricing with no hidden fees. Cancel anytime.
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="inline-flex items-center bg-white rounded-xl p-1.5 shadow-lg border-2 border-accent"
            >
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  billingCycle === 'monthly'
                    ? 'bg-[#F5C16C] text-[#0A1F44]'
                    : 'text-lightText hover:text-secondary'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  billingCycle === 'yearly'
                    ? 'bg-[#F5C16C] text-[#0A1F44]'
                    : 'text-lightText hover:text-secondary'
                }`}
              >
                <span>Yearly</span>
                <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                  Save 17%
                </span>
              </button>
            </motion.div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`relative bg-white rounded-2xl transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-lg ${
                  plan.popular
                    ? 'border-[#F5C16C] scale-105 shadow-xl'
                    : 'border-accent hover:border-primary shadow-xl'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-primary to-goldHover text-navyText px-4 py-1 text-xs font-bold rounded-bl-lg">
                    MOST POPULAR
                  </div>
                )}

                <div className={`h-2 bg-gradient-to-r ${plan.color}`} />

                <div className="p-8 flex flex-col">
                  <div className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                    <span className="material-symbols-outlined text-white text-3xl">{plan.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-secondary mb-2">{plan.name}</h3>
                  <p className="text-lightText mb-6">{plan.description}</p>

                  <div className="mb-6">
                    <div className="flex items-end mb-2">
                      <span className="text-4xl font-bold text-secondary">
                        {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                      </span>
                      <span className="text-sm text-gray-400 ml-2 mb-2">
                        /{billingCycle === 'monthly' ? 'month' : 'year'}
                      </span>
                    </div>
                    {billingCycle === 'yearly' && (
                      <p className="text-green-600 text-sm font-semibold flex items-center space-x-1">
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        <span>{plan.yearlyDiscount}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="material-symbols-outlined text-[#F5C16C] text-xs">check</span>
                        </div>
                        <span className="text-gray-600 leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <p className={`text-xs text-gray-400 ${plan.name === 'Starter' ? 'mb-8' : 'mb-4'}`}>No setup fees • Cancel anytime • 30-day money-back guarantee</p>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLoginHotel}
                    className={`w-full py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 mt-auto hover:bg-gradient-to-r hover:from-primary hover:to-goldHover hover:text-navyText ${
                      plan.popular
                        ? 'bg-[#F5C16C] text-[#0A1F44]'
                        : 'border border-gray-300'
                    }`}
                  >
                    <span className="material-symbols-outlined">rocket_launch</span>
                    <span>Get Started</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
              All Plans Include
            </h2>
            <p className="text-lg text-lightText">
              Every plan comes with these essential features
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: 'cloud', title: 'Cloud Based', desc: 'Access from anywhere' },
              { icon: 'lock', title: 'Secure Data', desc: 'Bank-level encryption' },
              { icon: 'phone_iphone', title: 'Mobile Apps', desc: 'iOS & Android' },
              { icon: 'receipt', title: 'GST Billing', desc: 'Fully compliant' },
              { icon: 'sync', title: 'Auto Backup', desc: 'Daily backups' },
              { icon: 'update', title: 'Free Updates', desc: 'Lifetime updates' },
              { icon: 'support_agent', title: 'Support', desc: 'Email & chat' },
              { icon: 'money_off', title: 'No Setup Fee', desc: 'Get started free' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-white to-accent p-6 rounded-xl border-2 border-accent hover:border-primary hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-goldHover rounded-lg flex items-center justify-center mx-auto mb-3 shadow-md">
                  <span className="material-symbols-outlined text-white text-2xl">{item.icon}</span>
                </div>
                <h3 className="font-bold text-secondary mb-1">{item.title}</h3>
                <p className="text-sm text-lightText">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-muted to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: 'Can I switch plans anytime?',
                a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.',
              },
              {
                q: 'Is there a setup fee?',
                a: 'No setup fees or hidden charges. You only pay the monthly or yearly subscription fee.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept credit cards, debit cards, UPI, net banking, and digital wallets.',
              },
              {
                q: 'Can I cancel anytime?',
                a: 'Yes, you can cancel your subscription at any time. No questions asked.',
              },
              {
                q: 'Do you offer training?',
                a: 'All plans include basic training videos. Enterprise plan includes personalized training.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl border-2 border-accent hover:border-primary hover:shadow-lg transition-all duration-300"
              >
                <h3 className="font-bold text-secondary mb-2 text-lg flex items-start space-x-2">
                  <span className="material-symbols-outlined text-primary">help</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-lightText ml-8">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-primary to-goldHover">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-navyText mb-6">
              Still Have Questions?
            </h2>
            <p className="text-xl text-secondary mb-10">
              Our team is here to help you choose the right plan for your business
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLoginHotel}
                className="px-8 py-4 bg-white text-primary font-bold rounded-xl shadow-2xl hover:shadow-3xl hover:bg-gradient-to-br hover:from-yellow-400 hover:to-yellow-600 hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 border border-primary hover:border-yellow-400"
              >
                <span className="material-symbols-outlined">play_circle</span>
                <span>Start Free Trial</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/contact'}
                className="px-8 py-4 bg-white text-primary font-bold rounded-xl shadow-2xl hover:shadow-3xl hover:bg-gradient-to-br hover:from-yellow-400 hover:to-yellow-600 hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 border border-primary hover:border-yellow-400"
              >
                <span className="material-symbols-outlined">support_agent</span>
                <span>Talk to Sales</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;

