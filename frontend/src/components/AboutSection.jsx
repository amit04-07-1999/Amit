import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { User, Briefcase, Code, Zap } from 'lucide-react';
import { aboutData } from '../data/mock';

const AboutSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const CountUp = ({ value, suffix = '' }) => {
    const countRef = useRef(null);
    const countInView = useInView(countRef, { once: true });
    
    return (
      <motion.span
        ref={countRef}
        className="text-4xl md:text-5xl font-bold gradient-text"
        initial={{ opacity: 0 }}
        animate={countInView ? { opacity: 1 } : {}}
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={countInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          {countInView && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {value}{suffix}
            </motion.span>
          )}
        </motion.span>
      </motion.span>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen py-24 md:py-32 px-6 overflow-hidden"
    >
      {/* Background Animation */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity }}
      >
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            filter: 'blur(80px)',
            y
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.span
            variants={itemVariants}
            className="inline-block px-4 py-2 text-sm font-medium tracking-wider text-purple-400 border border-purple-400/30 bg-purple-400/5 mb-4"
          >
            ABOUT ME
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          >
            Know <span className="gradient-text">Who I Am</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            A passionate developer crafting digital experiences
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Avatar / Image Side */}
          <motion.div
            className="relative flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Floating Avatar Container */}
              <motion.div
                className="relative w-72 h-72 md:w-80 md:h-80"
                animate={{
                  y: [-10, 10, -10]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 blur-2xl" />
                
                {/* Main Container */}
                <div className="relative w-full h-full glass-card p-2 overflow-hidden">
                  <div className="w-full h-full rounded-xl bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                    {/* Avatar Icon */}
                    <motion.div
                      className="text-8xl"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <User size={120} className="text-cyan-400/50" strokeWidth={1} />
                    </motion.div>
                  </div>
                  
                  {/* Animated Border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-transparent"
                    style={{
                      background: 'linear-gradient(var(--bg-secondary), var(--bg-secondary)) padding-box, linear-gradient(135deg, #00d4ff, #a855f7, #00d4ff) border-box'
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                </div>
              </motion.div>

              {/* Floating Elements */}
              {[Briefcase, Code, Zap].map((Icon, index) => (
                <motion.div
                  key={index}
                  className="absolute glass-card p-3"
                  style={{
                    top: index === 0 ? '-10%' : index === 1 ? '30%' : '70%',
                    left: index === 0 ? '80%' : index === 1 ? '-15%' : '85%'
                  }}
                  animate={{
                    y: [-8, 8, -8],
                    rotate: [-5, 5, -5]
                  }}
                  transition={{
                    duration: 4 + index,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                >
                  <Icon size={24} className="text-cyan-400" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Text Content Side */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-300 leading-relaxed"
            >
              {aboutData.bio}
            </motion.p>
            
            <motion.p
              variants={itemVariants}
              className="text-gray-400 leading-relaxed"
            >
              {aboutData.description}
            </motion.p>

            {/* Stats Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 pt-6"
            >
              {aboutData.stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="glass-card p-4 text-center group"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 0 30px rgba(0, 212, 255, 0.2)'
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <CountUp value={stat.value} suffix={stat.suffix} />
                  <p className="text-xs md:text-sm text-gray-400 mt-2 group-hover:text-cyan-400 transition-colors">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Download CV Button */}
            <motion.div variants={itemVariants} className="pt-4">
              <motion.a
                href="#contact"
                className="btn-primary inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Let's Connect
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
