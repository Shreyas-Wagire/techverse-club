import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, Mail, MapPin, Github, Linkedin, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const groupLinks = [
    'Hackathons',
    'DSA',
    'Web Development',
    'GD',
    'Resource Group'
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/techverse', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/company/techverse', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/techverse', label: 'Twitter' },
    { icon: Instagram, href: 'https://instagram.com/techverse', label: 'Instagram' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              className="flex items-center space-x-2 mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Code className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold gradient-text">Techverse</span>
            </motion.div>
            <p className="text-gray-400 mb-6 max-w-md">
              Empowering students to innovate, code, and collaborate. Join our community of 
              tech enthusiasts and transform your ideas into reality.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{label}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Groups Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Groups</h3>
            <ul className="space-y-3">
              {groupLinks.map((group) => (
                <li key={group}>
                  <Link
                    to={`/group/${group.toLowerCase().replace(/ /g, '-')}`}
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                  >
                    {group}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                  Gallery
                </Link>
              </li>
              <li>
                <button
                  onClick={() => window.open('https://forms.google.com/club-registration', '_blank')}
                  className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                >
                  Join Club
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-8 pt-8 border-t border-gray-800 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3">
            <Mail className="h-5 w-5 text-blue-400" />
            <a href="mailto:contact@techverse.edu" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
              contact@techverse.edu
            </a>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="h-5 w-5 text-blue-400" />
            <span className="text-gray-400">
              CSE Dept, ADCET, Ashta 416301.
            </span>
          </div>
        </div>



        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Techverse. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 sm:mt-0">
            Made with ❤️ by Techverse Web Dev Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;