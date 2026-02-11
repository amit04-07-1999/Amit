import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Building2, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { experienceData } from '../data/mock';

const TimelineItem = ({ experience, index, isLast }) => {
  const itemRef = useRef(null);
  const isInView = useInView(itemRef, { once: true, margin: "-100px" });
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={itemRef}
      className={`relative flex items-center mb-12 ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
    >
      {/* Content Card */}
      <motion.div
        className={`w-full lg:w-[calc(50%-40px)] ${isLeft ? 'lg:pr-8' : 'lg:pl-8'}`}
        initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="glass-card p-6 md:p-8 relative group cursor-pointer"
          whileHover={{ 
            scale: 1.02,
            boxShadow: '0 0 50px rgba(0, 212, 255, 0.2)'
          }}
        >
          {/* Glow Effect */}
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.1))'
            }}
          />

          {/* Company Badge */}
          <motion.div
            className="flex items-center gap-2 mb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20">
              <Building2 size={18} className="text-cyan-400" />
            </div>
            <span className="text-sm font-medium text-cyan-400">
              {experience.company}
            </span>
          </motion.div>

          {/* Position */}
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:gradient-text transition-all">
            {experience.position}
          </h3>

          {/* Duration */}
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
            <Calendar size={14} />
            <span>{experience.duration}</span>
          </div>

          {/* Highlights */}
          <ul className="space-y-3">
            {experience.highlights.map((highlight, hIndex) => (
              <motion.li
                key={hIndex}
                className="flex items-start gap-3 text-gray-300"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + hIndex * 0.1 }}
              >
                <ChevronRight size={16} className="text-purple-400 mt-1 flex-shrink-0" />
                <span className="text-sm leading-relaxed">{highlight}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      {/* Center Timeline Node */}
      <motion.div
        className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 z-10"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        <motion.div
          className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 border-4 border-black"
          animate={{
            boxShadow: [
              '0 0 10px rgba(0,212,255,0.5)',
              '0 0 30px rgba(168,85,247,0.5)',
              '0 0 10px rgba(0,212,255,0.5)'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </div>
  );
};

const ExperienceSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative min-h-screen py-24 md:py-32 px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
            bottom: '10%',
            left: '10%',
            filter: 'blur(80px)'
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-2 text-sm font-medium tracking-wider text-purple-400 border border-purple-400/30 bg-purple-400/5 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            CAREER PATH
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            Work <span className="gradient-text">Experience</span>
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            A timeline of my professional journey and achievements
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line - Desktop */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gray-800">
            <motion.div
              className="w-full bg-gradient-to-b from-cyan-500 to-purple-500"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Timeline Items */}
          {experienceData.map((experience, index) => (
            <TimelineItem
              key={experience.id}
              experience={experience}
              index={index}
              isLast={index === experienceData.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
