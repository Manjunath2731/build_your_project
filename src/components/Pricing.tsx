import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Basic',
      price: '₹2,500',
      description: 'Perfect for simple ready-made projects',
      features: [
        'Ready-made source code',
        'Project documentation',
        'Basic report template',
        'Email support',
        'Single project',
      ],
      highlighted: false,
      color: 'blue',
    },
    {
      name: 'Standard',
      price: '₹8,000',
      description: 'Most popular choice for custom projects',
      features: [
        'Custom project development',
        'Complete documentation',
        'PowerPoint presentation',
        'Code explanation session',
        'WhatsApp support',
        'Minor modifications included',
      ],
      highlighted: true,
      color: 'yellow',
    },
    {
      name: 'Premium',
      price: '₹12,000',
      description: 'Complete package with full support',
      features: [
        'Fully customized project',
        'Complete documentation',
        'PPT & Video explanation',
        'Live demo session',
        'Priority support (24/7)',
        'Unlimited revisions',
        'Project deployment help',
      ],
      highlighted: false,
      color: 'purple',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="pricing" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, #1D4ED8 1px, transparent 1px),
            linear-gradient(to bottom, #1D4ED8 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Transparent Pricing
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan for your academic project needs
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border ${
                plan.highlighted ? 'ring-4 ring-yellow-500 transform scale-105 border-yellow-500/50' : 'border-blue-500/20'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 right-0 bg-yellow-500 text-gray-900 px-4 py-1 rounded-bl-lg font-bold flex items-center gap-1">
                  <Star size={16} fill="currentColor" />
                  Most Popular
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-400 mb-6 text-sm">
                  {plan.description}
                </p>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-white">
                    {plan.price}
                  </span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-5 h-5 rounded-full ${
                        plan.highlighted ? 'bg-yellow-500' : 'bg-blue-500'
                      } flex items-center justify-center mt-0.5`}>
                        <Check size={14} className="text-white" />
                      </div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 ${
                    plan.highlighted
                      ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-400 shadow-yellow-500/50'
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-blue-500/50'
                  }`}
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className="text-center text-gray-400 mt-12">
          All plans include one-time payment. No hidden charges. Custom pricing available for bulk orders.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
