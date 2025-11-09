import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-blue-500/20 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, #1D4ED8 1px, transparent 1px),
            linear-gradient(to bottom, #1D4ED8 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Project<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-yellow-400">Worx</span>
            </h3>
            <p className="text-gray-400 mb-4">
              Your trusted partner for academic project success. Delivering quality projects since 2020.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700 transition-all duration-200 border border-blue-500/20"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700 transition-all duration-200 border border-blue-500/20"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700 transition-all duration-200 border border-blue-500/20"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-yellow-500 transition-colors duration-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-yellow-500 transition-colors duration-200">
                  Projects
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-yellow-500 transition-colors duration-200">
                  Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-yellow-500 transition-colors duration-200">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  Mobile Apps
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  AI / ML Projects
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  IoT Solutions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-1 flex-shrink-0 text-yellow-500" />
                <div>
                  <a
                    href="mailto:contact@projectworx.com"
                    className="hover:text-yellow-500 transition-colors duration-200"
                  >
                    contact@projectworx.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-1 flex-shrink-0 text-yellow-500" />
                <div>
                  <a
                    href="tel:+919876543210"
                    className="hover:text-yellow-500 transition-colors duration-200"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-yellow-500" />
                <div>Bangalore, Karnataka, India</div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 ProjectWorx. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
