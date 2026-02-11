// Mock data for Amit Kumar Yadav's Portfolio

export const personalInfo = {
  name: "Amit Kumar Yadav",
  title: "Full Stack Developer",
  subtitle: "MERN Specialist",
  typingTexts: [
    "Building Scalable Web Applications",
    "Real-Time Systems Expert",
    "WebRTC & Performance Driven Developer"
  ],
  email: "amit.yadav@email.com",
  phone: "+91 98765 43210",
  location: "India",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/amityadav",
    linkedin: "https://linkedin.com/in/amityadav",
    twitter: "https://twitter.com/amityadav"
  }
};

export const aboutData = {
  bio: "I'm a passionate Full Stack Developer with expertise in building production-ready web applications. I specialize in the MERN stack and have hands-on experience with real-time communication systems using WebRTC and Socket.IO.",
  description: "With over 2 years of professional experience, I've worked on diverse projects ranging from CRM systems to real-time desktop applications. I'm driven by creating efficient, scalable solutions that make a real impact.",
  stats: [
    { label: "Years Experience", value: 2, suffix: "+" },
    { label: "Major Projects", value: 6, suffix: "+" },
    { label: "Production Apps", value: 4, suffix: "" }
  ]
};

export const skillsData = {
  frontend: [
    { name: "React.js", level: 95 },
    { name: "Next.js", level: 88 },
    { name: "TypeScript", level: 85 },
    { name: "JavaScript", level: 95 },
    { name: "HTML5", level: 98 },
    { name: "CSS3", level: 92 }
  ],
  backend: [
    { name: "Node.js", level: 92 },
    { name: "Express.js", level: 90 }
  ],
  database: [
    { name: "MongoDB", level: 88 }
  ],
  devops: [
    { name: "AWS EC2", level: 82 },
    { name: "S3", level: 85 },
    { name: "Nginx", level: 80 },
    { name: "Certbot SSL", level: 78 },
    { name: "GitHub Actions CI/CD", level: 85 }
  ],
  advanced: [
    { name: "WebRTC", level: 88 },
    { name: "Socket.IO", level: 90 },
    { name: "Electron", level: 82 }
  ]
};

export const experienceData = [
  {
    id: 1,
    company: "TechNinza Pvt Ltd",
    position: "Full Stack Developer",
    duration: "Feb 2023 – Jan 2024",
    highlights: [
      "Developed and maintained full-stack web applications using MERN stack",
      "Implemented RESTful APIs and integrated third-party services",
      "Collaborated with cross-functional teams to deliver projects on time",
      "Optimized application performance and improved load times by 40%"
    ]
  },
  {
    id: 2,
    company: "Pizeonfly Pvt Ltd",
    position: "Senior Full Stack Developer",
    duration: "March 2024 – Oct 2025",
    highlights: [
      "Led development of multi-role CRM system serving 500+ users",
      "Built real-time features using Socket.IO for instant notifications",
      "Designed and implemented scalable database architecture",
      "Mentored junior developers and conducted code reviews"
    ]
  },
  {
    id: 3,
    company: "Seeds Of Innocence IVF",
    position: "Lead Developer",
    duration: "Nov 2025 – Present",
    highlights: [
      "Architecting healthcare management platform from scratch",
      "Implementing secure patient data management systems",
      "Building appointment scheduling and notification systems",
      "Ensuring HIPAA compliance and data security standards"
    ]
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Fly-Desk Remote Desktop System",
    description: "A powerful remote desktop application built with WebRTC and Electron, enabling seamless real-time screen sharing and remote control capabilities.",
    technologies: ["WebRTC", "Electron", "Node.js", "React"],
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600",
    github: "https://github.com",
    live: "https://flydesk.app"
  },
  {
    id: 2,
    title: "Pizeonfly CRM",
    description: "A comprehensive multi-role CRM system with lead management, task tracking, and analytics dashboard for sales teams.",
    technologies: ["React", "Node.js", "MongoDB", "Socket.IO"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
    github: "https://github.com",
    live: "https://pizeonfly.com"
  },
  {
    id: 3,
    title: "MERN E-Commerce App",
    description: "Full-featured e-commerce platform with product catalog, cart management, payment integration, and order tracking.",
    technologies: ["React", "Express", "MongoDB", "Stripe"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
    github: "https://github.com",
    live: "https://shop.demo.com"
  },
  {
    id: 4,
    title: "Real-time Chat Application",
    description: "A modern chat application with real-time messaging, file sharing, typing indicators, and read receipts.",
    technologies: ["React", "Socket.IO", "Node.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600",
    github: "https://github.com",
    live: "https://chat.demo.com"
  },
  {
    id: 5,
    title: "EdTech Student Dashboard",
    description: "Educational platform dashboard with course management, progress tracking, and interactive learning modules.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Chart.js"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600",
    github: "https://github.com",
    live: "https://edtech.demo.com"
  },
  {
    id: 6,
    title: "Lightspeed WooCommerce Gateway",
    description: "Custom payment gateway integration for WooCommerce enabling seamless Lightspeed POS transactions.",
    technologies: ["PHP", "WordPress", "REST API", "MySQL"],
    image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=600",
    github: "https://github.com",
    live: "https://gateway.demo.com"
  }
];

export const achievementsData = [
  { id: 1, title: "Projects Delivered", value: 15, icon: "rocket" },
  { id: 2, title: "Happy Clients", value: 12, icon: "users" },
  { id: 3, title: "Lines of Code", value: 100, suffix: "K+", icon: "code" },
  { id: 4, title: "Cups of Coffee", value: 500, suffix: "+", icon: "coffee" }
];
