import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rahul Kumar',
      college: 'B.Tech, VTU Bangalore',
      text: 'Got my final year project on time with complete documentation. The code was well-structured and easy to understand. Highly recommended!',
      rating: 5,
      image: 'https://ui-avatars.com/api/?name=Rahul+Kumar&background=1D4ED8&color=fff&size=128',
    },
    {
      name: 'Priya Sharma',
      college: 'MCA, Mumbai University',
      text: 'The custom project development service was excellent. They understood my requirements perfectly and delivered beyond expectations.',
      rating: 5,
      image: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=FECE00&color=000&size=128',
    },
    {
      name: 'Arjun Patel',
      college: 'BCA, Gujarat University',
      text: 'Best investment for my final year! The explanation video helped me present confidently. Got excellent marks in my project viva.',
      rating: 5,
      image: 'https://ui-avatars.com/api/?name=Arjun+Patel&background=10B981&color=fff&size=128',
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section className="py-20 bg-gray-950 relative overflow-hidden">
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
            Student Success Stories
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Don't just take our word for it - hear from students who aced their projects
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg shadow-blue-500/10 p-8 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 relative border border-blue-500/20"
            >
              <div className="absolute top-6 right-6 text-blue-500/20">
                <Quote size={48} fill="currentColor" />
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full border-4 border-blue-500/30 shadow-md"
                  />
                  <div>
                    <h4 className="font-bold text-white text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-400 text-sm">{testimonial.college}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="#FECE00" className="text-yellow-500" />
                  ))}
                </div>

                <p className="text-gray-300 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
