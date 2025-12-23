import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! We'll get back to you soon.`);
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: 'mail',
      title: 'Email',
      value: 'support@rasoiroom.com',
      link: 'mailto:support@rasoiroom.com',
    },
    {
      icon: 'phone',
      title: 'Phone',
      value: '+91 98765 43210',
      link: 'tel:+919876543210',
    },
    {
      icon: 'chat',
      title: 'WhatsApp',
      value: '+91 98765 43210',
      link: 'https://wa.me/919876543210',
    },
    {
      icon: 'location_on',
      title: 'Address',
      value: 'Mumbai, Maharashtra, India',
      link: null,
    },
  ];

  const supportHours = [
    { day: 'Monday - Friday', time: '9:00 AM - 8:00 PM' },
    { day: 'Saturday', time: '10:00 AM - 6:00 PM' },
    { day: 'Sunday', time: '10:00 AM - 4:00 PM' },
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
              <span className="material-symbols-outlined text-sm align-middle mr-1">support_agent</span>
              Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary mb-6">
              We'd Love to Hear From You
            </h1>
            <p className="text-xl text-lightText max-w-3xl mx-auto leading-relaxed">
              Have questions? Want a demo? Our friendly team is here to help you get started
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-accent"
            >
              <h2 className="text-2xl font-bold text-secondary mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-secondary mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-accent rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-secondary mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-accent rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-secondary mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-accent rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-secondary mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border-2 border-accent rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-primary to-goldHover text-navyText font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span className="material-symbols-outlined">send</span>
                  <span>Send Message</span>
                </motion.button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-accent">
                <h2 className="text-2xl font-bold text-secondary mb-6">Contact Information</h2>
                <div className="space-y-5">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ x: 5 }}
                      className="flex items-start space-x-4 group"
                    >
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300 border border-primary/20">
                        <span className="material-symbols-outlined text-primary text-2xl">{info.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-secondary mb-1">{info.title}</h3>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-primary hover:text-goldHover transition-colors duration-300"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-lightText">{info.value}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-secondary via-[#1B2A4E] to-[#142039] rounded-2xl shadow-xl p-8 text-white border-2 border-secondary">
                <h2 className="text-2xl font-bold mb-6">Support Hours</h2>
                <div className="space-y-4">
                  {supportHours.map((hours, index) => (
                    <div key={index} className="flex justify-between items-center pb-4 border-b border-white/20 last:border-b-0 last:pb-0">
                      <span className="text-gray-300">{hours.day}</span>
                      <span className="font-semibold">{hours.time}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-white/20">
                  <div className="flex items-center space-x-2 text-gray-300">
                    <span className="material-symbols-outlined text-primary text-2xl">language</span>
                    <span className="text-sm">24/7 support available via email</span>
                  </div>
                </div>
              </div>
            </motion.div>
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
              Quick Actions
            </h2>
            <p className="text-lg text-lightText">
              Need something specific? Choose from the options below
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-white to-accent p-8 rounded-2xl border-2 border-accent hover:border-primary hover:shadow-2xl transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-goldHover rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="material-symbols-outlined text-white text-3xl">calendar_month</span>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Schedule a Demo</h3>
              <p className="text-lightText mb-6">
                See Rasoi Room in action with a personalized demo
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => alert('Scheduling demo...')}
                className="px-6 py-3 bg-primary text-navyText font-semibold rounded-xl hover:bg-goldHover transition-colors duration-300 flex items-center justify-center space-x-2 mx-auto"
              >
                <span className="material-symbols-outlined text-sm">event</span>
                <span>Book Demo</span>
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-white to-accent p-8 rounded-2xl border-2 border-accent hover:border-secondary hover:shadow-2xl transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-secondary to-[#2A3F6E] rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="material-symbols-outlined text-white text-3xl">business_center</span>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Sales Inquiry</h3>
              <p className="text-lightText mb-6">
                Get pricing and plan details for your business
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => alert('Connecting to sales...')}
                className="px-6 py-3 bg-secondary text-white font-semibold rounded-xl hover:bg-[#2A3F6E] transition-colors duration-300 flex items-center justify-center space-x-2 mx-auto"
              >
                <span className="material-symbols-outlined text-sm">phone_in_talk</span>
                <span>Contact Sales</span>
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-gradient-to-br from-white to-accent p-8 rounded-2xl border-2 border-accent hover:border-green-600 hover:shadow-2xl transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="material-symbols-outlined text-white text-3xl">help</span>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">Technical Support</h3>
              <p className="text-lightText mb-6">
                Need help with your existing account?
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => alert('Opening support portal...')}
                className="px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors duration-300 flex items-center justify-center space-x-2 mx-auto"
              >
                <span className="material-symbols-outlined text-sm">support</span>
                <span>Get Support</span>
              </motion.button>
            </motion.div>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-navyText/80 mb-10">
              Join hundreds of businesses using Rasoi रूम to manage their operations
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => alert('Redirecting to Hotel Login...')}
              className="px-10 py-4 bg-white text-primary font-bold rounded-xl shadow-2xl hover:shadow-3xl hover:bg-gradient-to-br hover:from-yellow-400 hover:to-yellow-600 hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 mx-auto border border-primary hover:border-yellow-400"
            >
              <span className="material-symbols-outlined">rocket_launch</span>
              <span>Start Your Free Trial</span>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

