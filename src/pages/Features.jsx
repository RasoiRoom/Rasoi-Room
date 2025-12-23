import { motion } from 'framer-motion';

const Features = () => {
  const mainFeatures = [
    {
      icon: 'hotel',
      title: 'Hotel Room Management',
      description: 'Complete room booking system with check-in/check-out, room status tracking, housekeeping management, and guest history.',
      highlights: ['Room Booking', 'Guest Management', 'Housekeeping', 'Occupancy Reports'],
      color: 'from-secondary to-[#2A3F6E]',
    },
    {
      icon: 'restaurant_menu',
      title: 'Restaurant KOT System',
      description: 'Kitchen Order Ticket system for seamless restaurant operations with table management, order tracking, and kitchen display.',
      highlights: ['Table Management', 'Order Tracking', 'Kitchen Display', 'Waiter Assignment'],
      color: 'from-primary to-goldHover',
    },
    {
      icon: 'bakery_dining',
      title: 'Bakery POS',
      description: 'Fast and efficient point of sale system for bakeries with barcode scanning, quick billing, and product management.',
      highlights: ['Quick Billing', 'Barcode Support', 'Product Variants', 'Batch Tracking'],
      color: 'from-amber-600 to-primary',
    },
    {
      icon: 'inventory_2',
      title: 'Inventory Management',
      description: 'Track stock levels, manage suppliers, set reorder points, and get low stock alerts automatically.',
      highlights: ['Stock Tracking', 'Supplier Management', 'Auto Alerts', 'Purchase Orders'],
      color: 'from-purple-600 to-secondary',
    },
    {
      icon: 'bolt',
      title: 'Fast Billing',
      description: 'Lightning-fast billing with multiple payment modes, GST compliance, and instant invoice generation.',
      highlights: ['GST Compliant', 'Multiple Payments', 'Instant Invoices', 'Digital Receipts'],
      color: 'from-green-600 to-emerald-700',
    },
    {
      icon: 'analytics',
      title: 'Smart Reports',
      description: 'Real-time business analytics, sales reports, inventory insights, and performance dashboards.',
      highlights: ['Sales Analytics', 'Performance Metrics', 'Custom Reports', 'Export Options'],
      color: 'from-indigo-600 to-blue-700',
    },
    {
      icon: 'group',
      title: 'Multi-user Roles',
      description: 'Assign different roles and permissions to staff members for secure and organized operations.',
      highlights: ['Role Management', 'Permissions', 'Staff Tracking', 'Activity Logs'],
      color: 'from-pink-600 to-rose-700',
    },
    {
      icon: 'cloud',
      title: 'Cloud Based',
      description: 'Access your business from anywhere with secure cloud storage and automatic backups.',
      highlights: ['Remote Access', 'Auto Backup', 'Data Security', 'Multi-device'],
      color: 'from-cyan-600 to-blue-600',
    },
  ];

  const additionalFeatures = [
    { icon: 'phone_iphone', text: 'Mobile Responsive' },
    { icon: 'notifications', text: 'Real-time Notifications' },
    { icon: 'credit_card', text: 'Multiple Payment Modes' },
    { icon: 'print', text: 'Print Support' },
    { icon: 'lock', text: 'Secure & Encrypted' },
    { icon: 'language', text: 'Multi-language' },
    { icon: 'mail', text: 'Email Integration' },
    { icon: 'chat', text: 'WhatsApp Alerts' },
  ];

  return (
    <div className="pt-16 bg-white">
      <section className="py-20 bg-gradient-to-br from-accent via-white to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6 border border-primary/20">
              <span className="material-symbols-outlined text-sm align-middle mr-1">star</span>
              Powerful Features
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary mb-6">
              Everything You Need to Run Your Business
            </h1>
            <p className="text-xl text-lightText max-w-3xl mx-auto leading-relaxed">
              Comprehensive features designed specifically for hotels, restaurants, and bakeries
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-2xl border-2 border-accent hover:border-primary hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div className={`h-2 bg-gradient-to-r ${feature.color}`} />
                <div className="p-8">
                  <div className="flex items-start mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <span className="material-symbols-outlined text-white text-3xl">{feature.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-secondary mb-3">
                        {feature.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-lightText leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {feature.highlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="flex items-center space-x-2 text-sm"
                      >
                        <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                        <span className="text-secondary font-medium">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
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
              And Many More Features
            </h2>
            <p className="text-lg text-lightText">
              Additional capabilities to supercharge your business
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
                className="bg-white p-6 rounded-xl border-2 border-accent hover:border-primary hover:shadow-xl transition-all duration-300 text-center group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-goldHover rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300 shadow-md">
                  <span className="material-symbols-outlined text-white text-2xl">{feature.icon}</span>
                </div>
                <p className="text-secondary font-semibold text-sm">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-secondary to-[#2A3F6E]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary via-goldHover to-primary rounded-3xl p-8 lg:p-12 text-center shadow-2xl border-2 border-goldHover"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-navyText">
              Not Sure Which Features You Need?
            </h2>
            <p className="text-xl text-navyText/80 mb-8">
              Our team will help you choose the perfect setup for your business
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => alert('Redirecting to Hotel Login...')}
                className="px-8 py-4 bg-white text-primary font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span className="material-symbols-outlined">rocket_launch</span>
                <span>Get Started Now</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/contact'}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-primary transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span className="material-symbols-outlined">support_agent</span>
                <span>Contact Sales</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-secondary to-[#2A3F6E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary via-goldHover to-primary rounded-3xl p-8 lg:p-12 text-center shadow-2xl border-2 border-goldHover"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-navyText mb-12">
              Why Choose Rasoi रूम?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-2xl border-2 border-white/20 hover:border-primary transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-goldHover rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="material-symbols-outlined text-white text-3xl">rocket_launch</span>
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">Easy to Use</h3>
                <p className="text-lightText">
                  Intuitive interface that your staff will love. No technical knowledge required.
                </p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-2xl border-2 border-white/20 hover:border-primary transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-goldHover rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="material-symbols-outlined text-white text-3xl">payments</span>
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">Affordable Pricing</h3>
                <p className="text-lightText">
                  Flexible plans that fit your budget. No hidden costs or setup fees.
                </p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-2xl border-2 border-white/20 hover:border-primary transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-goldHover rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="material-symbols-outlined text-white text-3xl">support_agent</span>
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">24/7 Support</h3>
                <p className="text-lightText">
                  Round-the-clock support in your language whenever you need help.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Features;

