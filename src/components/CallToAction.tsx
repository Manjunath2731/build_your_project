import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';

const CallToAction = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 relative overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-6">
            <div className="bg-yellow-500 text-blue-900 px-6 py-2 rounded-full font-bold text-sm">
              🎓 Ready to Start Your Project?
            </div>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
            Have a Topic in Mind?
          </h2>

          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Get instant project consultation and free quotation. Our experts are available 24/7 to help you succeed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="https://wa.me/YOUR_WHATSAPP_NUMBER?text=Hi%2C%20I%27m%20interested%20in%20a%20final%20year%20project"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-10 py-5 bg-yellow-500 text-gray-900 font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-2xl hover:shadow-yellow-500/50 text-lg"
            >
              <MessageCircle size={24} />
              Chat on WhatsApp
              <ArrowRight size={20} />
            </motion.a>

            <motion.a
              href="mailto:contact@projectworx.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-10 py-5 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-200 border-2 border-white/30 text-lg"
            >
              Or Send Email
            </motion.a>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-white">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-yellow-500 mb-2">500+</div>
              <div className="text-blue-100">Projects Delivered</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-yellow-500 mb-2">98%</div>
              <div className="text-blue-100">Success Rate</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-yellow-500 mb-2">24/7</div>
              <div className="text-blue-100">Support Available</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
