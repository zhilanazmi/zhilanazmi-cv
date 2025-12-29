// CV Data - Single Source of Truth
// Parsed from Zhillan Azmi's ATS CV

export interface Experience {
  company: string;
  location: string;
  role: string;
  type: "internship" | "professional" | "organization";
  period: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  period: string;
  degree: string;
  detail: string;
}

export interface Certification {
  provider: string;
  name: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface CVData {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  website: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  skills: {
    category: string;
    items: string[];
  }[];
  socialLinks: SocialLink[];
  keywords: string[];
}

export const cvData: CVData = {
  name: "Zhillan Azmi",
  title: "Fullstack Developer | Marketing Content Creator",
  location: "Bandung, Indonesia",
  phone: "085159616116",
  email: "zhilannazmi@gmail.com",
  website: "https://zhilanazmi.com",
  
  summary: "A third-year student at Institut Teknologi Nasional Bandung. Informatics undergraduate student with strong skills in web development and content creator. Currently active as a Web Developer with over 3 years of experience, contributing to the development of user-friendly and responsive web applications. Involved with Plastic Guardian Organizations in Bandung, Indonesia, leveraging expertise in HTML, CSS, and JavaScript to create visually appealing designs and optimize landing pages for various devices. Experienced in social media content creation, with proven success in increasing engagement on platforms such as Instagram, LinkedIn, and Facebook. Additionally, passionate about cybersecurity, including identifying vulnerabilities in applications or websites.",

  experience: [
    {
      company: "PT. Timah Industri",
      location: "Cilegon, Indonesia",
      role: "Fullstack Developer",
      type: "internship",
      period: "February 2025 – July 2025",
      highlights: [
        "Implemented a comprehensive SOP Management System, enhancing cross-departmental process standardization",
        "Built dynamic Organizational Structure Management and department-specific modules (Lab, QC, R&D, Business Dev., Production Planning) with tailored workflows",
        "Applied role-based User Management & Authentication using Laravel Sanctum for robust data security",
        "Successfully centralized document management across 6+ departments, reducing information fragmentation and improving operational efficiency through workflow automation",
        "Engineered an Interactive Flowchart Editor with a drag-and-drop interface and real-time collaboration",
        "Implemented an Embeddable Widget System for seamless integration of business processes into external websites",
        "Built Multi-Process Support for standardized workflows like Production Planning and Sample Analysis"
      ]
    },
    {
      company: "PT. Alita Praya Mitra",
      location: "Jakarta, Indonesia",
      role: "Fullstack Developer",
      type: "internship",
      period: "September 2024 – February 2025",
      highlights: [
        "Responsible to build Laravel-based logistics management features",
        "Develop solutions that streamline the shipping and stock transfer process, helping businesses achieve efficiencies in stock and shipping management",
        "Focused on backend development and user interface integration to ensure ease of access and process efficiency in the application system",
        "Able to simplify the logistics management process to support more effective business operations through a structured and reliable application system",
        "Design, develop, and maintain APIs to support front-end functionalities and ensure high performance and responsiveness"
      ]
    },
    {
      company: "Himpunan Mahasiswa Informatika Bandung",
      location: "Bandung, Indonesia",
      role: "Head of Research and Technology Department",
      type: "organization",
      period: "January 2025 – Present",
      highlights: [
        "Carry out strategic design and technical implementation in developing academic quality and technological development through training, education, and evaluation of member performance by paying attention to the output produced in each activity"
      ]
    },
    {
      company: "Himpunan Mahasiswa Informatika Bandung",
      location: "Bandung, Indonesia",
      role: "Staff of Education and Training",
      type: "organization",
      period: "July 2024 – December 2024",
      highlights: [
        "Develop and implement development programs to improve member soft and hard skills",
        "Planning education work programs to improve academic performance",
        "Organize soft skills training related to self-development and personal branding through LinkedIn"
      ]
    },
    {
      company: "Himpunan Mahasiswa Informatika Bandung",
      location: "Bandung, Indonesia",
      role: "Staff of Technology Development",
      type: "organization",
      period: "August 2023 – June 2024",
      highlights: [
        "Managing and developing Himpunan Mahasiswa Informatika website",
        "Integrate new features that can improve the user experience",
        "Making the HMIF website a leading source of information in the field of technology on campus"
      ]
    },
    {
      company: "Plastic Guardian",
      location: "Bandung, Indonesia",
      role: "Web Developer",
      type: "professional",
      period: "September 2023 – Present",
      highlights: [
        "Manage Landing Page to responsive and optimized for various devices and screen sizes, including desktops, tablets, and mobile devices",
        "Provide support and maintenance for existing web applications, troubleshoot issues, and implement updates and enhancements as needed",
        "Integrate new features that can improve the user experience",
        "Implement an attractive and responsive visual design",
        "Using git for version control and repository"
      ]
    },
    {
      company: "Bump Burger",
      location: "Bandung, Indonesia",
      role: "Web Developer",
      type: "professional",
      period: "October 2020 – May 2021",
      highlights: [
        "Manage Landing Page to responsive and optimized for various devices and screen sizes, including desktops, tablets, and mobile devices",
        "Provide support and maintenance for existing web applications, troubleshoot issues, and implement updates and enhancements as needed",
        "Integrate new features that can improve the user experience",
        "Developing a web application to make it easier for buyers to find out what products are sell on the website"
      ]
    },
    {
      company: "When Student Company",
      location: "Bandung, Indonesia",
      role: "Web Developer & Marketing Content Creator",
      type: "professional",
      period: "October 2019 – March 2020",
      highlights: [
        "Manage Landing Page to responsive and optimized for various devices and screen sizes",
        "Provide support and maintenance for existing web applications",
        "Conceptualize, create, and produce engaging content for instagram feeds",
        "Collaborate with the marketing team to develop content ideas",
        "Creating a timeline regarding the time and also the type of content that will be uploaded"
      ]
    }
  ],

  education: [
    {
      institution: "Institut Teknologi Nasional Bandung",
      period: "2022 - Present",
      degree: "Undergraduate",
      detail: "Third Year Informatics Student - GPA 3.30"
    },
    {
      institution: "SMAN 10 Bandung",
      period: "2018 - 2021",
      degree: "High School",
      detail: "Natural Science – Grade 81"
    }
  ],

  certifications: [
    { provider: "Cisco", name: "Introduction to Cybersecurity" },
    { provider: "Cisco", name: "Networking Basics" },
    { provider: "Cisco", name: "Networking Essentials" },
    { provider: "Google", name: "Google Analytics for Beginners" },
    { provider: "CertiProf", name: "Cyber Security Foundation Professional Certificate" }
  ],

  skills: [
    {
      category: "Frontend",
      items: ["ReactJS", "JavaScript", "HTML", "CSS", "Front-end Development"]
    },
    {
      category: "Backend",
      items: ["PHP", "Laravel", "Node.js", "MySQL", "Database Management System (DBMS)"]
    },
    {
      category: "DevOps & Tools",
      items: ["Git", "GitHub", "Linux System Administration", "Linux Operating System"]
    },
    {
      category: "Marketing",
      items: ["Social Media Marketing", "Social Media Management", "Content Creation"]
    }
  ],

  socialLinks: [
    { platform: "GitHub", url: "https://github.com/zhillanazmi", icon: "github" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/zhillanazmi", icon: "linkedin" },
    { platform: "Email", url: "mailto:zhilannazmi@gmail.com", icon: "mail" },
    { platform: "Instagram", url: "https://instagram.com/zhillanazmi", icon: "instagram" }
  ],

  keywords: [
    "Laravel", "ReactJS", "JavaScript", "PHP", "MySQL", "Node.js",
    "Git", "GitHub", "Linux", "API Development", "Cybersecurity",
    "Laravel Sanctum", "Responsive Design", "Web Development",
    "Fullstack", "Frontend", "Backend", "DBMS"
  ]
};
