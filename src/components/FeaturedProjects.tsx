import { motion } from 'framer-motion';
import { Eye, Calendar, Newspaper, Brain, BookOpen, Wifi } from 'lucide-react';

const FeaturedProjects = () => {
  const projects = [
    {
      icon: Calendar,
      title: 'College Event Management System',
      description: 'Complete web-based system to manage college events, registrations, and notifications with admin panel.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
      tags: ['Web', 'React', 'Node.js'],
    },
    {
      icon: Newspaper,
      title: 'Fake News Detection using NLP',
      description: 'AI-powered system to detect and classify fake news using natural language processing and machine learning.',
      image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=300&fit=crop',
      tags: ['AI', 'Python', 'ML'],
    },
    {
      icon: Wifi,
      title: 'Smart Energy Meter IoT Project',
      description: 'IoT-based energy monitoring system with real-time consumption tracking and mobile app integration.',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=300&fit=crop',
      tags: ['IoT', 'Arduino', 'Mobile'],
    },
    {
      icon: Brain,
      title: 'Emotion Detection from Text',
      description: 'ML model to analyze text and detect emotional sentiment with high accuracy using deep learning.',
      image: 'https://images.unsplash.com/photo-1516110833967-0b5716ca1387?w=400&h=300&fit=crop',
      tags: ['ML', 'Python', 'NLP'],
    },
    {
      icon: BookOpen,
      title: 'Library Management System',
      description: 'Full-featured library system with book tracking, member management, and automated fine calculation.',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop',
      tags: ['Web', 'Database', 'PHP'],
    },
    {
      icon: Wifi,
      title: 'Vehicle Accident Alert System',
      description: 'IoT-based automatic accident detection and alert system with GPS location tracking.',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop',
      tags: ['IoT', 'GPS', 'Mobile'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section id="projects" className="py-20 bg-gray-950 relative overflow-hidden">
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
            Featured Projects
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Explore our collection of ready-made projects with complete source code and documentation
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg shadow-blue-500/10 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 border border-blue-500/20 hover:border-blue-400/40"
              >
                <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg">
                    <Icon className="text-blue-700" size={24} />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium border border-blue-500/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40">
                    <Eye size={18} />
                    View Details
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
