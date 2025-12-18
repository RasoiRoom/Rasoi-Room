import { motion } from 'framer-motion';

const About = () => {
  const values = [
    {
      icon: 'target',
      title: 'Our Mission',
      description: 'To empower Indian hospitality businesses with smart, affordable, and easy-to-use technology that drives growth and efficiency.',
    },
    {
      icon: 'visibility',
      title: 'Our Vision',
      description: 'To become the most trusted hospitality management platform in India, helping thousands of hotels and restaurants thrive.',
    },
    {
      icon: 'lightbulb',
      title: 'Innovation',
      description: 'We constantly evolve our platform with cutting-edge features based on real feedback from our customers.',
    },
    {
      icon: 'handshake',
      title: 'Customer First',
      description: 'Your success is our success. We provide 24/7 support and training to ensure you get the most from our software.',
    },
  ];

  const milestones = [
    { year: '2020', title: 'Founded', description: 'Started with a vision to digitize Indian hospitality' },
    { year: '2021', title: '100+ Clients', description: 'Reached our first major milestone' },
    { year: '2022', title: 'KOT System Launch', description: 'Introduced restaurant management features' },
    { year: '2023', title: '500+ Happy Users', description: 'Growing strong across multiple cities' },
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
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary mb-6">
              About <span className="text-primary">Rasoi रूम</span>
            </h1>
            <p className="text-xl text-lightText max-w-3xl mx-auto leading-relaxed">
              We're on a mission to transform the Indian hospitality industry with modern, 
              intelligent software that makes running hotels, restaurants, and bakeries easier than ever.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-2xl p-8 lg:p-16 border-2 border-accent"
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-secondary mb-6">
                  Built for Indian Hospitality
                </h2>
                <p className="text-lightText text-lg leading-relaxed mb-6">
                  Rasoi रूम was born from a deep understanding of the unique challenges faced by 
                  Indian hotels, restaurants, and bakeries. We've worked closely with business owners 
                  to create a platform that truly meets their needs.
                </p>
                <p className="text-lightText text-lg leading-relaxed mb-6">
                  From managing hotel rooms to handling kitchen orders, from bakery billing to 
                  comprehensive inventory tracking — we've built everything you need to run your 
                  business smoothly and efficiently.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2 bg-accent px-4 py-2 rounded-lg border border-primary/20">
                    <span className="material-symbols-outlined text-primary text-2xl">flag</span>
                    <span className="font-semibold text-secondary">Made in India</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-accent px-4 py-2 rounded-lg border border-primary/20">
                    <span className="material-symbols-outlined text-primary text-2xl">cloud</span>
                    <span className="font-semibold text-secondary">Cloud Based</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-accent px-4 py-2 rounded-lg border border-primary/20">
                    <span className="material-symbols-outlined text-primary text-2xl">lock</span>
                    <span className="font-semibold text-secondary">Secure & Safe</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-primary to-goldHover p-6 rounded-2xl text-center shadow-xl"
                >
                  <div className="text-4xl font-bold mb-2 text-navyText">500+</div>
                  <div className="text-navyText/80">Active Users</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-secondary to-[#2A3F6E] p-6 rounded-2xl text-center shadow-xl"
                >
                  <div className="text-4xl font-bold mb-2 text-white">50+</div>
                  <div className="text-gray-200">Cities</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-green-600 to-emerald-700 p-6 rounded-2xl text-center shadow-xl"
                >
                  <div className="text-4xl font-bold mb-2 text-white">24/7</div>
                  <div className="text-gray-200">Support</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-purple-600 to-pink-600 p-6 rounded-2xl text-center shadow-xl"
                >
                  <div className="text-4xl font-bold mb-2 text-white">99.9%</div>
                  <div className="text-gray-200">Uptime</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
              Our Values
            </h2>
            <p className="text-lg text-lightText max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-white to-accent p-8 rounded-2xl border-2 border-accent hover:border-primary hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-goldHover rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <span className="material-symbols-outlined text-white text-3xl">{value.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">{value.title}</h3>
                <p className="text-lightText leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-muted to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-lightText max-w-2xl mx-auto">
              From a small startup to serving hundreds of businesses
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-secondary to-primary hidden lg:block" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`flex flex-col lg:flex-row gap-8 items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className="flex-1 lg:text-right lg:pr-12">
                    {index % 2 === 0 && (
                      <div className="bg-white p-6 rounded-2xl shadow-xl border-2 border-accent hover:border-primary transition-all duration-300">
                        <div className="text-4xl font-bold text-primary mb-2">{milestone.year}</div>
                        <h3 className="text-2xl font-bold text-secondary mb-2">{milestone.title}</h3>
                        <p className="text-lightText">{milestone.description}</p>
                      </div>
                    )}
                  </div>

                  <div className="hidden lg:block w-8 h-8 bg-gradient-to-br from-primary to-goldHover rounded-full border-4 border-white shadow-xl z-10" />

                  <div className="flex-1 lg:pl-12">
                    {index % 2 !== 0 && (
                      <div className="bg-white p-6 rounded-2xl shadow-xl border-2 border-accent hover:border-primary transition-all duration-300">
                        <div className="text-4xl font-bold text-primary mb-2">{milestone.year}</div>
                        <h3 className="text-2xl font-bold text-secondary mb-2">{milestone.title}</h3>
                        <p className="text-lightText">{milestone.description}</p>
                      </div>
                    )}
                  </div>

                  <div className="lg:hidden bg-white p-6 rounded-2xl shadow-xl border-2 border-accent hover:border-primary transition-all duration-300 w-full">
                    <div className="text-4xl font-bold text-primary mb-2">{milestone.year}</div>
                    <h3 className="text-2xl font-bold text-secondary mb-2">{milestone.title}</h3>
                    <p className="text-lightText">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary via-goldHover to-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-navyText mb-6">
              Join the Rasoi रूम Family
            </h2>
            <p className="text-xl text-navyText/80 mb-10">
              Be part of India's fastest growing hospitality software platform
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => alert('Redirecting to Hotel Login...')}
              className="px-10 py-4 bg-white text-primary font-bold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center space-x-2 mx-auto"
            >
              <span className="material-symbols-outlined">rocket_launch</span>
              <span>Get Started Today</span>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;

