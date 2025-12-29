// Portfolio data for Prasanna S A

export const personalInfo = {
  name: "Prasanna S A",
  title: "Full Stack Developer",
  tagline: "Building scalable web applications with modern technologies",
  bio: "Final-year software engineering student with hands-on experience in full stack and backend development. Currently working at Ramco Systems, I specialize in building real-world projects that solve practical problems. Passionate about creating efficient, user-friendly applications using cutting-edge technologies.",
  location: "Chennai, Tamil Nadu",
  email: "prasannask2593@gmail.com",
  phone: "+91 93427 34534",
  resumeUrl: "/resume.pdf",
  avatar: "https://avatars.githubusercontent.com/u/147254363?v=4",
  heroImage: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxjb2Rpbmd8ZW58MHx8fHwxNzY3MDI0MDY1fDA&ixlib=rb-4.1.0&q=85"
};

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/prasannask17",
    icon: "Github"
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/prasanna-sa/",
    icon: "Linkedin"
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/prasannask17/",
    icon: "Code2"
  },
  {
    name: "CodeChef",
    url: "https://www.codechef.com/users/prasannaa25",
    icon: "Trophy"
  },
  {
    name: "Email",
    url: "mailto:prasannask2593@gmail.com",
    icon: "Mail"
  }
];

export const skills = [
  {
    category: "Languages",
    items: ["C++", "Python", "JavaScript", "SQL"]
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "FastAPI"]
  },
  {
    category: "Databases",
    items: ["MongoDB", "MySQL", "SQL Server"]
  },
  {
    category: "ML/AI",
    items: ["TensorFlow", "Keras", "Machine Learning"]
  },
  {
    category: "Tools",
    items: ["Git", "Postman", "Blender"]
  }
];

export const projects = [
  {
    id: 1,
    title: "IntegriProct",
    subtitle: "Assessment Proctoring System",
    description: "Built a comprehensive rule-based proctoring system with tab switch detection, webcam recording, and copy-paste tracking. Features a live dashboard for educators with real-time alerts, screen/webcam monitoring, and activity logs. Includes test resumability and analytics to calculate cheating probability and generate integrity reports.",
    technologies: ["Next.js", "Node.js", "Python"],
    githubUrl: "https://github.com/prasannask17/IntegriProct",
    featured: true
  },
  {
    id: 2,
    title: "IndoSecure",
    subtitle: "Banking Management System",
    description: "Developed a scalable SOA-based banking system with dual portals for admin and customer operations. Features include account management, KYC verification, loan processing, and real-time transactions. Integrated third-party APIs (CIBIL, PayGateway, Aadhaar/PAN) for loan eligibility and verification, with MAC address firewall and rate limiting for security.",
    technologies: ["React.js", "Node.js", "MongoDB"],
    featured: true
  },
  {
    id: 3,
    title: "SnapNPlate",
    subtitle: "Food Classification System",
    description: "Built a CNN-based food classification system across 10 categories using data augmentation techniques. Deployed the model with FastAPI for real-time image uploads and faster predictions. Achieved high accuracy through transfer learning and custom neural network architecture.",
    technologies: ["Python", "TensorFlow", "Keras", "FastAPI"],
    githubUrl: "https://github.com/prasannask17/SnapNPlate",
    featured: true
  },
  {
    id: 4,
    title: "AgroSense",
    subtitle: "Agricultural Intelligence Platform",
    description: "Agricultural technology platform focused on providing intelligent solutions for modern farming challenges. Implements data-driven insights for crop management and agricultural optimization.",
    technologies: ["React.js", "Node.js"],
    githubUrl: "https://github.com/prasannask17/AgroSense",
    featured: false
  },
  {
    id: 5,
    title: "E-commerce Platform",
    subtitle: "Full-featured Online Store",
    description: "Complete e-commerce solution with product management, shopping cart, payment integration, and user authentication. Built with modern web technologies for optimal performance and user experience.",
    technologies: ["TypeScript", "React"],
    githubUrl: "https://github.com/prasannask17/Ecom",
    featured: false
  },
  {
    id: 6,
    title: "TaskCard Importer",
    subtitle: "Productivity Tool",
    description: "Efficient task management tool for importing and organizing project tasks. Streamlines workflow management with intuitive interface and seamless data handling.",
    technologies: ["JavaScript"],
    githubUrl: "https://github.com/prasannask17/TaskCard-Importer",
    featured: false
  }
];

export const experience = [
  {
    id: 1,
    title: "Project Trainee",
    company: "Ramco Systems",
    location: "Chennai, Tamil Nadu",
    period: "July 2024 - December 2024",
    description: "Working on real-world software development projects, gaining hands-on experience in enterprise application development and modern software engineering practices.",
    current: true
  }
];

export const education = [
  {
    id: 1,
    degree: "M.Sc Integrated Software Systems",
    institution: "Coimbatore Institute of Technology",
    period: "November 2021 - Present",
    cgpa: "7.54/10"
  }
];
