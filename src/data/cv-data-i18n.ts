// CV Data with i18n support
export interface Experience {
  company: string;
  location: string;
  role: {
    en: string;
    id: string;
  };
  type: "internship" | "professional" | "organization";
  period: {
    en: string;
    id: string;
  };
  highlights: {
    en: string[];
    id: string[];
  };
}

export interface Education {
  institution: string;
  period: string;
  degree: {
    en: string;
    id: string;
  };
  detail: {
    en: string;
    id: string;
  };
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

export interface CVDataI18n {
  name: string;
  title: {
    en: string;
    id: string;
  };
  location: string;
  phone: string;
  email: string;
  website: string;
  summary: {
    en: string;
    id: string;
  };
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

export const cvDataI18n: CVDataI18n = {
  name: "Zhillan Azmi",
  title: {
    en: "Fullstack Developer | Bug Hunter",
    id: "Fullstack Developer | Bug Hunter"
  },
  location: "Bandung, Indonesia",
  phone: "085159616116",
  email: "zhilannazmi@gmail.com",
  website: "https://zhilanazmi.id",
  
  summary: {
    en: "A third-year student at Institut Teknologi Nasional Bandung. Informatics undergraduate student with strong skills in web development and content creator. Currently active as a Web Developer with over 3 years of experience, contributing to the development of user-friendly and responsive web applications. Involved with Plastic Guardian Organizations in Bandung, Indonesia, leveraging expertise in HTML, CSS, and JavaScript to create visually appealing designs and optimize landing pages for various devices. Experienced in social media content creation, with proven success in increasing engagement on platforms such as Instagram, LinkedIn, and Facebook. Additionally, passionate about cybersecurity, including identifying vulnerabilities in applications or websites.",
    id: "Mahasiswa tahun ketiga di Institut Teknologi Nasional Bandung. Mahasiswa sarjana Informatika dengan keterampilan kuat dalam pengembangan web dan pembuat konten. Saat ini aktif sebagai Web Developer dengan pengalaman lebih dari 3 tahun, berkontribusi dalam pengembangan aplikasi web yang ramah pengguna dan responsif. Terlibat dengan Organisasi Plastic Guardian di Bandung, Indonesia, memanfaatkan keahlian dalam HTML, CSS, dan JavaScript untuk membuat desain yang menarik secara visual dan mengoptimalkan halaman landing untuk berbagai perangkat. Berpengalaman dalam pembuatan konten media sosial, dengan kesuksesan terbukti dalam meningkatkan engagement di platform seperti Instagram, LinkedIn, dan Facebook. Selain itu, bersemangat tentang keamanan siber, termasuk mengidentifikasi kerentanan dalam aplikasi atau situs web."
  },

  experience: [
    {
      company: "PT. Timah Industri",
      location: "Cilegon, Indonesia",
      role: {
        en: "Fullstack Developer",
        id: "Fullstack Developer"
      },
      type: "internship",
      period: {
        en: "February 2025 – July 2025",
        id: "Februari 2025 – Juli 2025"
      },
      highlights: {
        en: [
          "Implemented a comprehensive SOP Management System, enhancing cross-departmental process standardization",
          "Built dynamic Organizational Structure Management and department-specific modules (Lab, QC, R&D, Business Dev., Production Planning) with tailored workflows",
          "Applied role-based User Management & Authentication using Laravel Sanctum for robust data security",
          "Successfully centralized document management across 6+ departments, reducing information fragmentation and improving operational efficiency through workflow automation",
          "Engineered an Interactive Flowchart Editor with a drag-and-drop interface and real-time collaboration",
          "Implemented an Embeddable Widget System for seamless integration of business processes into external websites",
          "Built Multi-Process Support for standardized workflows like Production Planning and Sample Analysis"
        ],
        id: [
          "Mengimplementasikan Sistem Manajemen SOP yang komprehensif, meningkatkan standarisasi proses lintas departemen",
          "Membangun Manajemen Struktur Organisasi yang dinamis dan modul khusus departemen (Lab, QC, R&D, Business Dev., Perencanaan Produksi) dengan alur kerja yang disesuaikan",
          "Menerapkan User Management & Authentication berbasis role menggunakan Laravel Sanctum untuk keamanan data yang kuat",
          "Berhasil memusatkan manajemen dokumen di lebih dari 6 departemen, mengurangi fragmentasi informasi dan meningkatkan efisiensi operasional melalui otomasi alur kerja",
          "Merancang Interactive Flowchart Editor dengan antarmuka drag-and-drop dan kolaborasi real-time",
          "Mengimplementasikan Embeddable Widget System untuk integrasi proses bisnis yang mulus ke situs web eksternal",
          "Membangun Multi-Process Support untuk alur kerja standar seperti Perencanaan Produksi dan Analisis Sampel"
        ]
      }
    },
    {
      company: "PT. Alita Praya Mitra",
      location: "Jakarta, Indonesia",
      role: {
        en: "Fullstack Developer",
        id: "Fullstack Developer"
      },
      type: "internship",
      period: {
        en: "September 2024 – February 2025",
        id: "September 2024 – Februari 2025"
      },
      highlights: {
        en: [
          "Responsible to build Laravel-based logistics management features",
          "Develop solutions that streamline the shipping and stock transfer process, helping businesses achieve efficiencies in stock and shipping management",
          "Focused on backend development and user interface integration to ensure ease of access and process efficiency in the application system",
          "Able to simplify the logistics management process to support more effective business operations through a structured and reliable application system",
          "Design, develop, and maintain APIs to support front-end functionalities and ensure high performance and responsiveness"
        ],
        id: [
          "Bertanggung jawab membangun fitur manajemen logistik berbasis Laravel",
          "Mengembangkan solusi yang menyederhanakan proses pengiriman dan transfer stok, membantu bisnis mencapai efisiensi dalam manajemen stok dan pengiriman",
          "Fokus pada pengembangan backend dan integrasi antarmuka pengguna untuk memastikan kemudahan akses dan efisiensi proses dalam sistem aplikasi",
          "Mampu menyederhanakan proses manajemen logistik untuk mendukung operasi bisnis yang lebih efektif melalui sistem aplikasi yang terstruktur dan andal",
          "Merancang, mengembangkan, dan memelihara API untuk mendukung fungsionalitas front-end dan memastikan performa tinggi serta responsivitas"
        ]
      }
    },
    {
      company: "Himpunan Mahasiswa Informatika Bandung",
      location: "Bandung, Indonesia",
      role: {
        en: "Head of Research and Technology Department",
        id: "Kepala Departemen Riset dan Teknologi"
      },
      type: "organization",
      period: {
        en: "January 2025 – Present",
        id: "Januari 2025 – Sekarang"
      },
      highlights: {
        en: [
          "Carry out strategic design and technical implementation in developing academic quality and technological development through training, education, and evaluation of member performance by paying attention to the output produced in each activity"
        ],
        id: [
          "Melaksanakan desain strategis dan implementasi teknis dalam mengembangkan kualitas akademik dan pengembangan teknologi melalui pelatihan, pendidikan, dan evaluasi kinerja anggota dengan memperhatikan output yang dihasilkan dalam setiap kegiatan"
        ]
      }
    },
    {
      company: "Himpunan Mahasiswa Informatika Bandung",
      location: "Bandung, Indonesia",
      role: {
        en: "Staff of Education and Training",
        id: "Staff Pendidikan dan Pelatihan"
      },
      type: "organization",
      period: {
        en: "July 2024 – December 2024",
        id: "Juli 2024 – Desember 2024"
      },
      highlights: {
        en: [
          "Develop and implement development programs to improve member soft and hard skills",
          "Planning education work programs to improve academic performance",
          "Organize soft skills training related to self-development and personal branding through LinkedIn"
        ],
        id: [
          "Mengembangkan dan mengimplementasikan program pengembangan untuk meningkatkan soft dan hard skills anggota",
          "Merencanakan program kerja pendidikan untuk meningkatkan performa akademik",
          "Menyelenggarakan pelatihan soft skills terkait pengembangan diri dan personal branding melalui LinkedIn"
        ]
      }
    },
    {
      company: "Himpunan Mahasiswa Informatika Bandung",
      location: "Bandung, Indonesia",
      role: {
        en: "Staff of Technology Development",
        id: "Staff Pengembangan Teknologi"
      },
      type: "organization",
      period: {
        en: "August 2023 – June 2024",
        id: "Agustus 2023 – Juni 2024"
      },
      highlights: {
        en: [
          "Managing and developing Himpunan Mahasiswa Informatika website",
          "Integrate new features that can improve the user experience",
          "Making the HMIF website a leading source of information in the field of technology on campus"
        ],
        id: [
          "Mengelola dan mengembangkan website Himpunan Mahasiswa Informatika",
          "Mengintegrasikan fitur baru yang dapat meningkatkan pengalaman pengguna",
          "Menjadikan website HMIF sebagai sumber informasi terdepan di bidang teknologi di kampus"
        ]
      }
    },
    {
      company: "Plastic Guardian",
      location: "Bandung, Indonesia",
      role: {
        en: "Web Developer",
        id: "Web Developer"
      },
      type: "professional",
      period: {
        en: "September 2023 – Present",
        id: "September 2023 – Sekarang"
      },
      highlights: {
        en: [
          "Manage Landing Page to responsive and optimized for various devices and screen sizes, including desktops, tablets, and mobile devices",
          "Provide support and maintenance for existing web applications, troubleshoot issues, and implement updates and enhancements as needed",
          "Integrate new features that can improve the user experience",
          "Implement an attractive and responsive visual design",
          "Using git for version control and repository"
        ],
        id: [
          "Mengelola Landing Page agar responsif dan optimal untuk berbagai perangkat dan ukuran layar, termasuk desktop, tablet, dan perangkat mobile",
          "Memberikan dukungan dan pemeliharaan untuk aplikasi web yang ada, mengatasi masalah, dan mengimplementasikan pembaruan dan peningkatan sesuai kebutuhan",
          "Mengintegrasikan fitur baru yang dapat meningkatkan pengalaman pengguna",
          "Mengimplementasikan desain visual yang menarik dan responsif",
          "Menggunakan git untuk version control dan repository"
        ]
      }
    },
    {
      company: "Bump Burger",
      location: "Bandung, Indonesia",
      role: {
        en: "Web Developer",
        id: "Web Developer"
      },
      type: "professional",
      period: {
        en: "October 2020 – May 2021",
        id: "Oktober 2020 – Mei 2021"
      },
      highlights: {
        en: [
          "Manage Landing Page to responsive and optimized for various devices and screen sizes, including desktops, tablets, and mobile devices",
          "Provide support and maintenance for existing web applications, troubleshoot issues, and implement updates and enhancements as needed",
          "Integrate new features that can improve the user experience",
          "Developing a web application to make it easier for buyers to find out what products are sell on the website"
        ],
        id: [
          "Mengelola Landing Page agar responsif dan optimal untuk berbagai perangkat dan ukuran layar, termasuk desktop, tablet, dan perangkat mobile",
          "Memberikan dukungan dan pemeliharaan untuk aplikasi web yang ada, mengatasi masalah, dan mengimplementasikan pembaruan dan peningkatan sesuai kebutuhan",
          "Mengintegrasikan fitur baru yang dapat meningkatkan pengalaman pengguna",
          "Mengembangkan aplikasi web untuk memudahkan pembeli mengetahui produk yang dijual di website"
        ]
      }
    },
    {
      company: "When Student Company",
      location: "Bandung, Indonesia",
      role: {
        en: "Web Developer & Marketing Content Creator",
        id: "Web Developer & Marketing Content Creator"
      },
      type: "professional",
      period: {
        en: "October 2019 – March 2020",
        id: "Oktober 2019 – Maret 2020"
      },
      highlights: {
        en: [
          "Manage Landing Page to responsive and optimized for various devices and screen sizes",
          "Provide support and maintenance for existing web applications",
          "Conceptualize, create, and produce engaging content for instagram feeds",
          "Collaborate with the marketing team to develop content ideas",
          "Creating a timeline regarding the time and also the type of content that will be uploaded"
        ],
        id: [
          "Mengelola Landing Page agar responsif dan optimal untuk berbagai perangkat dan ukuran layar",
          "Memberikan dukungan dan pemeliharaan untuk aplikasi web yang ada",
          "Membuat konsep, membuat, dan memproduksi konten menarik untuk feed Instagram",
          "Berkolaborasi dengan tim marketing untuk mengembangkan ide konten",
          "Membuat timeline mengenai waktu dan juga jenis konten yang akan diunggah"
        ]
      }
    }
  ],

  education: [
    {
      institution: "Institut Teknologi Nasional Bandung",
      period: "2022 - Present",
      degree: {
        en: "Undergraduate",
        id: "Sarjana"
      },
      detail: {
        en: "Final Year Informatics Student",
        id: "Mahasiswa Informatika Tahun Akhir"
      }
    },
    {
      institution: "SMAN 10 Bandung",
      period: "2018 - 2021",
      degree: {
        en: "High School",
        id: "SMA"
      },
      detail: {
        en: "Natural Science",
        id: "IPA"
      }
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
    { platform: "GitHub", url: "https://github.com/zhilanazmi", icon: "github" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/zhilanazmi", icon: "linkedin" },
    { platform: "Email", url: "mailto:zhilannazmi@gmail.com", icon: "mail" },
    { platform: "Instagram", url: "https://instagram.com/zhilanazmi", icon: "instagram" }
  ],

  keywords: [
    "Laravel", "ReactJS", "JavaScript", "PHP", "MySQL", "Node.js",
    "Git", "GitHub", "Linux", "API Development", "Cybersecurity",
    "Laravel Sanctum", "Responsive Design", "Web Development",
    "Fullstack", "Frontend", "Backend", "DBMS"
  ]
};


