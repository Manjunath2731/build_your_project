import { motion } from 'framer-motion';
import { Code, Smartphone, Brain, Cpu, BarChart3 } from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Full-stack web applications with modern frameworks',
      gradient: 'from-blue-500 to-blue-700',
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Android & iOS applications for various platforms',
      gradient: 'from-purple-500 to-purple-700',
    },
    {
      icon: Brain,
      title: 'AI / Machine Learning',
      description: 'Intelligent systems with ML algorithms',
      gradient: 'from-pink-500 to-pink-700',
    },
    {
      icon: Cpu,
      title: 'IoT / Embedded',
      description: 'Smart devices and IoT solutions',
      gradient: 'from-green-500 to-green-700',
    },
    {
      icon: BarChart3,
      title: 'Data Science',
      description: 'Data analysis and visualization projects',
      gradient: 'from-orange-500 to-orange-700',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="services" className="py-20 bg-gray-900 relative overflow-hidden">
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
            Project Categories
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Choose from our wide range of project categories tailored for your academic needs
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg shadow-blue-500/10 p-6 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer border border-blue-500/20 hover:border-blue-400/40"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${category.gradient} rounded-lg flex items-center justify-center mb-4 mx-auto`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 text-center">
                  {category.title}
                </h3>
                <p className="text-gray-400 text-center text-sm">
                  {category.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;
