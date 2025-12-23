import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: 'Features', path: '/features' },
      { name: 'Pricing', path: '/pricing' },
      { name: 'About', path: '/about' },
    ],
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Careers', path: '/contact' },
      { name: 'Blog', path: '/contact' },
    ],
    Support: [
      { name: 'Contact Us', path: '/contact' },
      { name: 'Help Center', path: '/contact' },
      { name: 'Documentation', path: '/contact' },
    ],
    Legal: [
      { name: 'Privacy Policy', path: '/contact' },
      { name: 'Terms of Service', path: '/contact' },
      { name: 'Cookie Policy', path: '/contact' },
    ],
  };

  const socialLinks = [
    { icon: 'facebook', name: 'Facebook', url: '#' },
    { icon: 'alternate_email', name: 'Twitter', url: '#' },
    { icon: 'photo_camera', name: 'Instagram', url: '#' },
    { icon: 'business', name: 'LinkedIn', url: '#' },
  ];

  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6 group">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <span className="material-symbols-outlined text-white text-2xl">restaurant</span>
              </div>
              <div className="flex items-center">
                <span className="text-2xl font-bold text-white">Rasoi</span>
                <span className="text-2xl font-bold text-yellow-400 ml-1">रूम</span>
              </div>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-sm">
              India's leading hospitality management software for hotels, restaurants, and bakeries.
              Streamline your operations with our smart, cloud-based solution.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 hover:bg-black rounded-lg flex items-center justify-center transition-all duration-300 border border-yellow-400 hover:border-black"
                  aria-label={social.name}
                >
                  <span className="material-symbols-outlined text-white text-xl">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links], index) => (
            <div key={index}>
              <h3 className="text-lg font-bold mb-4 text-yellow-400">{category}</h3>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-yellow-400 transition-all duration-300 text-sm flex items-center space-x-1 group hover:translate-x-1"
                    >
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-600 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm text-center md:text-left">
              © {currentYear} Rasoi रूम. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-300">
              <Link to="/contact" className="hover:text-yellow-400 transition-all duration-300 hover:translate-x-1">
                Privacy
              </Link>
              <Link to="/contact" className="hover:text-yellow-400 transition-all duration-300 hover:translate-x-1">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

