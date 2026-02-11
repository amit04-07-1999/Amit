import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  Code2, Server, Database, Cloud, Cpu, Layers,
  Monitor, Globe, Zap, GitBranch, Box, Radio
} from 'lucide-react';
import { skillsData } from '../data/mock';

const SkillCard = ({ skill, index, category }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(y, [-50, 50], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-50, 50], [-10, 10]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const getIcon = () => {
    const iconMap = {
      'React.js': Monitor,
      'Next.js': Globe,
      'TypeScript': Code2,
      'JavaScript': Zap,
      'HTML5': Layers,
      'CSS3': Layers,
      'Node.js': Server,
      'Express.js': Server,
      'MongoDB': Database,
      'AWS EC2': Cloud,
      'S3': Cloud,
      'Nginx': Server,
      'Certbot SSL': GitBranch,
      'GitHub Actions CI/CD': GitBranch,
      'WebRTC': Radio,
      'Socket.IO': Radio,
      'Electron': Box
    };
    const IconComponent = iconMap[skill.name] || Cpu;
    return <IconComponent size={24} />;
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative group perspective-1000"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <motion.div
        className="glass-card p-5 cursor-pointer relative overflow-hidden"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ 
          scale: 1.02,
          boxShadow: '0 0 40px rgba(0, 212, 255, 0.3)'
        }}
      >
        {/* Glow Border */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(168,85,247,0.2))',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex items-center gap-4">
          <motion.div
            className="p-3 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 text-cyan-400"
            animate={{
              boxShadow: [
                '0 0 10px rgba(0,212,255,0.2)',
                '0 0 20px rgba(0,212,255,0.4)',
                '0 0 10px rgba(0,212,255,0.2)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {getIcon()}
          </motion.div>
          
          <div className="flex-1">
            <h4 className="font-semibold text-white mb-2">{skill.name}</h4>
            
            {/* Progress Bar */}
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #00d4ff, #a855f7)'
                }}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${skill.level}%` } : {}}
                transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
              />
            </div>
            
            <motion.span
              className="text-xs text-gray-500 mt-1 block"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1 + index * 0.1 }}
            >
              {skill.level}%
            </motion.span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const SkillCategory = ({ title, skills, icon: Icon, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="space-y-4"
    >
      <motion.div
        className="flex items-center gap-3 mb-6"
        whileHover={{ x: 10 }}
      >
        <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20">
          <Icon size={20} className="text-cyan-400" />
        </div>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </motion.div>
      
      <div className="grid gap-3">
        {skills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} category={title} />
        ))}
      </div>
    </motion.div>
  );
};

const SkillsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });

  const categories = [
    { title: 'Frontend', skills: skillsData.frontend, icon: Monitor },
    { title: 'Backend', skills: skillsData.backend, icon: Server },
    { title: 'Database', skills: skillsData.database, icon: Database },
    { title: 'DevOps', skills: skillsData.devops, icon: Cloud },
    { title: 'Advanced', skills: skillsData.advanced, icon: Cpu }
  ];

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative min-h-screen py-24 md:py-32 px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 212, 255, 0.08) 0%, transparent 70%)',
            top: '20%',
            right: '-10%',
            filter: 'blur(80px)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-2 text-sm font-medium tracking-wider text-cyan-400 border border-cyan-400/30 bg-cyan-400/5 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            MY EXPERTISE
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            Technical <span className="gradient-text">Skills</span>
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            Technologies and tools I work with to bring ideas to life
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <SkillCategory
              key={category.title}
              {...category}
              delay={index * 0.2}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
