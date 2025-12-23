import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  const handleLoginHotel = () => {
    alert('Redirecting to Hotel Login...');
  };

  const handleLoginRestaurant = () => {
    alert('Redirecting to Restaurant Login...');
  };

  const features = [
    {
      icon: 'hotel',
      title: 'Hotel Management',
      description: 'Complete room booking and management system',
    },
    {
      icon: 'restaurant_menu',
      title: 'Restaurant KOT',
      description: 'Kitchen Order Ticket system for smooth operations',
    },
    {
      icon: 'bakery_dining',
      title: 'Bakery POS',
      description: 'Fast billing and inventory for your bakery',
    },
    {
      icon: 'analytics',
      title: 'Smart Reports',
      description: 'Real-time analytics and business insights',
    },
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '1M+', label: 'Transactions Processed' },
    { number: '99.9%', label: 'Uptime Guarantee' },
    { number: '24/7', label: 'Customer Support' },
  ];

  return (
    <div className="pt-16">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-accent via-white to-muted">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6 border border-primary/20">
                <span className="material-symbols-outlined text-sm align-middle mr-1">rocket_launch</span>
                India's Modern Hospitality Software
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold text-secondary mb-6 leading-tight"
            >
              One Smart Software for
              <br />
              <span className="text-gradient">Hotel, Restaurant & Bakery</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-lightText max-w-3xl mx-auto mb-10 leading-relaxed"
            >
              Streamline your hospitality business with automated billing, KOT management,
              inventory tracking, and real-time reports. Built for Indian hotels, restaurants, and bakeries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLoginHotel}
                className="px-8 py-4 bg-gradient-to-r from-secondary to-[#2A3F6E] text-white font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 w-full sm:w-auto flex items-center justify-center space-x-2"
              >
                <span className="material-symbols-outlined">hotel</span>
                <span>Login as Hotel</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLoginRestaurant}
                className="px-8 py-4 bg-gradient-to-r from-primary to-goldHover text-navyText font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 w-full sm:w-auto flex items-center justify-center space-x-2"
              >
                <span className="material-symbols-outlined">restaurant_menu</span>
                <span>Login as Restaurant</span>
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 flex items-center justify-center space-x-8 text-sm text-lightText"
            >
              <div className="flex items-center space-x-2">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span>Cloud Based</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span>No Setup Fee</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span>24/7 Support</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-accent via-white to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
              Everything You Need in One Place
            </h2>
            <p className="text-lg text-lightText max-w-2xl mx-auto">
              Complete business management solution designed for the Indian hospitality industry
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -15 }}
                className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl border border-accent hover:border-primary shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <span className="material-symbols-outlined text-white text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">{feature.title}</h3>
                <p className="text-lightText leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-accent via-white to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
              Trusted by Businesses Across India
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-accent cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <div className="text-5xl sm:text-6xl lg:text-7xl font-bold text-secondary mb-2">
                  {stat.number}
                </div>
                <div className="text-lightText text-xs font-medium uppercase tracking-wide">{stat.label}</div>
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
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navyText mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Join hundreds of hotels and restaurants using Rasoi रूम every day
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLoginHotel}
                className="px-8 py-4 bg-yellow-400 text-navyText font-bold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span className="material-symbols-outlined">rocket_launch</span>
                <span>Get Started Today</span>
              </motion.button>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-transparent border-2 border-navyText text-navyText font-bold rounded-xl hover:bg-navyText hover:text-white transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span className="material-symbols-outlined">support_agent</span>
                  <span>Contact Sales</span>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

