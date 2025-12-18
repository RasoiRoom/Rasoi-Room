import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Features', path: '/features' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLoginHotel = () => {
    alert('Redirecting to Hotel Login...');
  };

  const handleLoginRestaurant = () => {
    alert('Redirecting to Restaurant Login...');
  };

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg py-3'
          : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-goldHover rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <span className="material-symbols-outlined text-white text-2xl">restaurant</span>
            </div>
            <div className="flex items-center">
              <span className="text-2xl font-bold text-secondary">Rasoi</span>
              <span className="text-2xl font-bold text-primary ml-1">रूम</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 relative group ${
                  location.pathname === link.path
                    ? 'text-primary'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${
                    location.pathname === link.path ? 'w-full' : ''
                  }`}
                />
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-3">
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowLoginDropdown(!showLoginDropdown)}
                className="px-6 py-2.5 bg-gradient-to-r from-primary to-goldHover text-navyText font-semibold rounded-lg shadow-md hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
              >
                <span className="material-symbols-outlined text-lg">login</span>
                <span>Login</span>
              </motion.button>

              <AnimatePresence>
                {showLoginDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border-2 border-accent overflow-hidden"
                  >
                    <button
                      onClick={handleLoginHotel}
                      className="w-full px-6 py-3 text-left hover:bg-accent transition-colors duration-200 flex items-center space-x-3 group"
                    >
                      <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                        <span className="material-symbols-outlined text-secondary text-lg">hotel</span>
                      </div>
                      <div>
                        <p className="font-semibold text-secondary text-sm">Login as Hotel</p>
                        <p className="text-xs text-lightText">Room Management</p>
                      </div>
                    </button>
                    <div className="h-px bg-border" />
                    <button
                      onClick={handleLoginRestaurant}
                      className="w-full px-6 py-3 text-left hover:bg-accent transition-colors duration-200 flex items-center space-x-3 group"
                    >
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <span className="material-symbols-outlined text-primary text-lg">restaurant_menu</span>
                      </div>
                      <div>
                        <p className="font-semibold text-secondary text-sm">Login as Restaurant</p>
                        <p className="text-xs text-lightText">KOT & Bakery POS</p>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-accent transition-colors"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-secondary transform transition-all duration-300 ${
                  isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-full h-0.5 bg-secondary transition-all duration-300 ${
                  isMobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`w-full h-0.5 bg-secondary transform transition-all duration-300 ${
                  isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'bg-accent text-primary'
                      : 'text-secondary hover:bg-muted'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                <button
                  onClick={handleLoginHotel}
                  className="w-full px-4 py-3 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary/90 transition-colors flex items-center justify-center space-x-2"
                >
                  <span className="material-symbols-outlined">hotel</span>
                  <span>Login as Hotel</span>
                </button>
                <button
                  onClick={handleLoginRestaurant}
                  className="w-full px-4 py-3 bg-primary text-navyText font-semibold rounded-lg hover:bg-goldHover transition-colors flex items-center justify-center space-x-2"
                >
                  <span className="material-symbols-outlined">restaurant_menu</span>
                  <span>Login as Restaurant</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

