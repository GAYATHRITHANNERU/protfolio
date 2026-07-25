export interface Project {
  id: string;
  title: string;
  category: 'AI/ML' | 'Web Apps' | 'Data Analytics';
  description: string;
  highlights: string[];
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
  image: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: Array<{
    name: string;
    level: string; // e.g. "Advanced", "Intermediate"
    badgeColor?: string;
  }>;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Internship' | 'Education' | 'Certification';
  description: string[];
  skillsUsed: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  badge: string;
}

export const PERSONAL_INFO = {
  name: "GAYATHRI THANNEERU",
  role: "Full Stack Developer & AI / ML Engineer",
  subtitle: "Aspiring Data Analyst & Web Developer specializing in AI-driven solution design, interactive data dashboards, and modern full-stack web applications.",
  bio: "I am a Computer Science Engineering student passionate about transforming raw data into actionable insights and building scalable web applications. With hands-on Machine Learning internship experience at IBM and practical full-stack projects, I bridge the gap between intelligent AI algorithms and sleek, intuitive web interfaces.",
  location: "Bengaluru / Andhra Pradesh, India",
  email: "thanneerugayathri2004@gmail.com",
  phone: "+91 8555010990",
  github: "https://github.com/GAYATHRITHANNEERU",
  linkedin: "https://www.linkedin.com/in/thanneerugayathri0806",
  twitter: "https://twitter.com",
  education: {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Malineni Perumallu Sulemanamma Women's Engineering College (JNTUK)",
    period: "2022 - 2026",
    cgpa: "7.5 / 10.0",
  },
  stats: [
    { label: "ML & Web Projects", value: "8+" },
    { label: "IBM Internship Completed", value: "1" },
    { label: "Professional Certifications", value: "4" },
    { label: "CGPA", value: "7.5" },
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming & Web",
    iconName: "Code",
    skills: [
      { name: "Python", level: "Advanced" },
      { name: "SQL", level: "Intermediate" },
      { name: "JavaScript", level: "Advanced" },
      { name: "TypeScript", level: "Intermediate" },
      { name: "HTML5 / CSS3", level: "Advanced" },
      { name: "React.js", level: "Advanced" },
      { name: "Next.js", level: "Intermediate" },
      { name: "Tailwind CSS", level: "Advanced" },
    ]
  },
  {
    title: "AI, ML & NLP",
    iconName: "BrainCircuit",
    skills: [
      { name: "Scikit-Learn", level: "Advanced" },
      { name: "NLP (TF-IDF, Stemming)", level: "Advanced" },
      { name: "Pandas & NumPy", level: "Advanced" },
      { name: "Logistic Regression", level: "Intermediate" },
      { name: "Random Forest & SVM", level: "Intermediate" },
      { name: "Naive Bayes & KNN", level: "Intermediate" },
      { name: "Decision Trees", level: "Intermediate" },
    ]
  },
  {
    title: "Data Visualization & Tools",
    iconName: "BarChart3",
    skills: [
      { name: "Streamlit", level: "Advanced" },
      { name: "Power BI", level: "Intermediate" },
      { name: "Matplotlib & Plotly", level: "Advanced" },
      { name: "Microsoft Excel", level: "Advanced" },
      { name: "Git & GitHub", level: "Advanced" },
      { name: "AWS Cloud", level: "Intermediate" },
      { name: "VS Code", level: "Advanced" },
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Machine Learning Intern",
    company: "IBM",
    location: "Bengaluru, India",
    period: "June 2024 - July 2024",
    type: "Internship",
    description: [
      "Collaborated with IBM's data science team to clean, transform, and preprocess large unstructured datasets using Pandas and NumPy, ensuring high data integrity for ML model training.",
      "Participated in agile sprint meetings and assisted in designing AI-driven business solutions including Natural Language Processing (NLP) workflows.",
      "Optimized data pipeline execution speed and conducted exploratory data analysis for predictive analytics models."
    ],
    skillsUsed: ["Python", "Pandas", "NumPy", "NLP", "Scikit-Learn", "Data Preprocessing"]
  },
  {
    role: "B.Tech in Computer Science & Engineering",
    company: "Malineni Perumallu Sulemanamma Women's Engineering College (JNTUK)",
    location: "Andhra Pradesh, India",
    period: "2022 - 2026",
    type: "Education",
    description: [
      "Pursuing Bachelor of Technology in Computer Science & Engineering with a cumulative CGPA of 7.5.",
      "Core coursework: Database Management Systems, Object-Oriented Programming, Algorithms, Data Structures, Software Engineering, Artificial Intelligence."
    ],
    skillsUsed: ["Data Structures", "DBMS", "Software Engineering", "Python", "SQL", "Web Development"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "IBM Certified Artificial Intelligence & Machine Learning",
    issuer: "IBM",
    badge: "IBM AI/ML"
  },
  {
    title: "Python Full Stack Development Internship Program",
    issuer: "Industry Partner",
    badge: "Full Stack"
  },
  {
    title: "AWS Cloud Certified",
    issuer: "Amazon Web Services",
    badge: "AWS Cloud"
  },
  {
    title: "Certified DBMS (Database Management Systems)",
    issuer: "NPTEL",
    badge: "NPTEL"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "social-media-reputation",
    title: "Social Media Brand Reputation Monitoring System",
    category: "AI/ML",
    description: "An interactive web-based sentiment analysis platform that evaluates social media text into Positive, Neutral, and Negative sentiment categories in real time.",
    highlights: [
      "Trained and evaluated 6 Machine Learning models: KNN, SVM, Random Forest, Decision Tree, Multinomial Naive Bayes, and Logistic Regression.",
      "Implemented a comprehensive NLP preprocessing pipeline featuring RegEx cleaning, stopword removal, Snowball Stemming, and TF-IDF Vectorization.",
      "Built dynamic visualization dashboards using Plotly & Streamlit displaying comment sentiment distribution, platform-wide trends, and model accuracy/F1-scores.",
      "Engineered a priority-based comment ranking algorithm enabling brands to immediately address critical negative feedback."
    ],
    tags: ["Python", "NLP", "Streamlit", "Scikit-Learn", "TF-IDF", "Plotly", "Machine Learning"],
    githubUrl: "https://github.com/GAYATHRITHANNEERU",
    demoUrl: "https://github.com/GAYATHRITHANNEERU",
    featured: true,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "ai-customer-insights",
    title: "AI-Powered Customer Insights & Analytics Dashboard",
    category: "Data Analytics",
    description: "A full-stack predictive analytics suite combining Python data processing pipelines with Next.js & Tailwind frontend visualizers for real-time business metrics.",
    highlights: [
      "Integrated machine learning segmentation models with interactive frontend charts for customer churn prediction.",
      "Created dynamic KPI counters, trend charts, and downloadable reports with customizable data filters.",
      "Utilized Power BI & Plotly visual components for high-impact executive summaries."
    ],
    tags: ["Next.js", "React", "Python", "Tailwind CSS", "Power BI", "Scikit-Learn", "Chart.js"],
    githubUrl: "https://github.com/GAYATHRITHANNEERU",
    demoUrl: "https://github.com/GAYATHRITHANNEERU",
    featured: true,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "fullstack-ecommerce-app",
    title: "Modern E-Commerce Storefront with Recommendation Engine",
    category: "Web Apps",
    description: "A production-grade, highly responsive web store featuring modern product galleries, interactive cart management, and content-based recommendation logic.",
    highlights: [
      "Built with Next.js App Router, TypeScript, and Tailwind CSS with smooth Framer Motion micro-interactions.",
      "Implemented intelligent product recommendation filters powered by Python backend microservices.",
      "Optimized for 100/100 Lighthouse performance with responsive image loading and glassmorphism styling."
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "SQL", "Node.js"],
    githubUrl: "https://github.com/GAYATHRITHANNEERU",
    demoUrl: "https://github.com/GAYATHRITHANNEERU",
    featured: true,
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "aws-cloud-data-pipeline",
    title: "Cloud Automated Data Pipeline & Disease Insights",
    category: "AI/ML",
    description: "Cloud-hosted pipeline that automates data ingestion, cleaning, and predictive modeling for health metrics and data trends.",
    highlights: [
      "Deployed automated data ingestion workflows leveraging AWS cloud infrastructure.",
      "Applied statistical models to predict disease probability based on multi-variate diagnostic records.",
      "Built clean reporting dashboards for instant medical diagnostic feedback."
    ],
    tags: ["AWS Cloud", "Python", "SQL", "Scikit-Learn", "Pandas", "Data Cleaning"],
    githubUrl: "https://github.com/GAYATHRITHANNEERU",
    demoUrl: "https://github.com/GAYATHRITHANNEERU",
    featured: false,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop"
  }
];
