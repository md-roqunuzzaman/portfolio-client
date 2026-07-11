
export const profile = {
  name: "Md Roqunuzzaman", 
  designation: "Full Stack Developer", // TODO
  tagline: "I build fast, accessible web apps end to end — from database to pixel.",
  location: "Jiangxi,China", // TODO
  email: "khanrokon571@gmail.com", // TODO
  phone: "+8615579864382", // TODO
  whatsapp: "+8801309260116", // TODO, optional — leave blank string to hide
  photo: "/roqun1.jpg", // TODO: replace with /your-photo.jpg in public/
  resumeUrl: "/resume.docx", // TODO: replace with your real resume file in public/
  social: {
    github: "https://github.com/md-roqunuzzaman",
    linkedin: "www.linkedin.com/in/roqunuzzaman-saikat-65035a267",
    twitter: "https://twitter.com/yourusername",
    facebook: "https://www.facebook.com/100079121015110/",
  },
};

export const about = {
  paragraphs: [
  "I started my programming journey with curiosity and a desire to understand how technology works behind the scenes. What began with writing simple programs gradually became a passion for solving problems, building applications, and understanding how different parts of software systems work together — from user interactions to data flow and backend processes.",

  "Currently, I focus on building full-stack applications with modern technologies like React, TypeScript, Node.js, Express.js, PostgreSQL, Prisma, and MongoDB. I enjoy creating responsive user interfaces, designing clean APIs, modeling databases, and developing secure, scalable systems. Through my projects, I have gained practical experience with authentication, CRUD operations, REST APIs, database management, and real-world application architecture.",

  "Outside of coding, I enjoy exploring new technologies, learning AI/ML, studying software architecture, and improving my problem-solving skills. I like experimenting with new tools, continuously learning better development practices, and building software that is simple, reliable, and impactful."
],
  highlights: [
    { label: "Years coding", value: "3+" },
    { label: "Projects shipped", value: "15+" },
    { label: "Cups of coffee", value: "∞" },
  ],
};

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", level: 90 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "TypeScript", level: 78 },
      { name: "Tailwind CSS", level: 88 },
      { name: "HTML5 / CSS3", level: 95 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 85 },
      { name: "Prisma", level: 75 },
      { name: "PostgreSQL", level: 72 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Git / GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 65 },
      { name: "Vercel / Render", level: 80 },
      { name: "Postman", level: 82 },
    ],
  },
];

export const education = [
  {
    degree: "B.SC in Computer Science & Technology", // TODO
    institution: "Gannan Normal University", // TODO
    duration: "2023 — 2027",
    detail: "coursework in Nodejs, DBMS, Operating Systems, Computer Networks,AI/ML.",
  },
  {
    degree: "Higher Secondary Certificate (HSC), Science",
    institution: "Masjid Mission Academy",
    duration: "2019 — 2021",
    detail: "Physics, Chemistry, Mathematics.",
  },
];

export const experience = [
  {
    role: "Backend Developer",
    company: "Self-learning",
    duration: "Jan 2026 — Present",
    points: [
      "Built RentNest, a production-ready rental property management backend using Node.js, Express.js, TypeScript, PostgreSQL, Prisma ORM, JWT, and Stripe.",
      "Implemented role-based authentication, rental workflows, payment processing, reviews, and admin analytics following REST API best practices.",
      "Tested and documented APIs with Postman while focusing on clean architecture and scalable backend development.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Self-learning",
    duration: "Sep 2025 — Dec 2025",
    points: [
      "Developed EasyMart, a full-stack MERN e-commerce application with authentication, product management, shopping cart, and order processing.",
      "Built responsive React interfaces and integrated them with Express.js and MongoDB backend services.",
      "Deployed and tested the application while following modern full-stack development practices.",
    ],
  },
];

// Projects are also served from the backend API (/api/projects) once it's running.
// This local copy is used as a fallback so the site still works with no backend.
export const projects = [
 {
  id: 1,
  slug: "rentnest-backend",
  name: "RentNest — Rental Property Management API",
  image: "/rentNest.png",
  summary:
    "A secure RESTful backend API for rental property management featuring role-based authentication, rental workflows, Stripe payments, and admin analytics.",
  description:
    "RentNest is a scalable backend application built with Node.js, Express.js, TypeScript, Prisma ORM, and PostgreSQL. The API supports three roles: Tenant, Landlord, and Admin. Tenants can browse properties, submit rental requests, complete payments through Stripe, and leave reviews after successful rentals. Landlords can manage properties and approve or reject rental requests. Administrators can manage users, properties, rental requests, and monitor platform statistics. The project follows a modular architecture with JWT authentication, role-based authorization, centralized error handling, and clean REST API design.",
  stack: [
    "Node.js",
    "Express.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma ORM",
    "JWT",
    "Stripe",
    "REST API"
  ],
  liveUrl: "https://rentnest-7.onrender.com/",
  githubUrl: "https://github.com/md-roqunuzzaman/RentNest",
  challenges:
    "The most challenging part was implementing Stripe Checkout with webhook verification. Since payment confirmation is asynchronous, I securely verified webhook signatures and used Prisma transactions to update payment records and rental statuses atomically, preventing duplicate or inconsistent data.",
  improvements:
    "Future enhancements include Swagger/OpenAPI documentation, Docker containerization, Redis caching, automated testing with Jest, rate limiting, email notifications, and Cloudinary integration for property image management."
},
  {
  id: 2,
  slug: "easymart",
  name: "EasyMart — Full-Stack Grocery Shopping System",
  image: "/project2.png",
  summary:
    "A full-stack grocery shopping platform with secure authentication, Stripe payments, order management, and a powerful admin dashboard.",
  description:
    "EasyMart is a production-ready MERN e-commerce application that delivers a complete online grocery shopping experience. Users can browse products, search, manage carts and wishlists, complete secure Stripe payments, and track order history. The platform also includes an admin dashboard for managing users, products, orders, and payment monitoring.",
  stack: [
    "React",
    "Tailwind CSS",
    "React Router",
    "TanStack Query",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Firebase Authentication",
    "JWT",
    "Stripe",
    "Nodemailer",
  ],
  liveUrl: "https://auth-d5867.web.app/",
  githubUrl: "https://github.com/md-roqunuzzaman/Easy_mart-grocery-shopping-system",
  challenges:
    "The biggest challenge was implementing a secure authentication and authorization flow across the frontend and backend while integrating Stripe payments. I solved it by combining Firebase Authentication with JWT-based authorization and building protected APIs that ensured only authenticated users could access carts, orders, and payment features.",
  improvements:
    "Future improvements include product reviews and ratings, discount coupons, inventory management, real-time order tracking, and an advanced analytics dashboard for administrators.",
},
  {
  id: 3,
  slug: "coffee-store-management-system",
  name: "Coffee Store Management System — Full-Stack MERN Application",
  image: "/project3.png",
  summary:
    "A full-stack coffee management platform with Firebase authentication, protected routes, and complete CRUD functionality for managing coffee products and users.",
  description:
    "Coffee Store Management System is a full-stack MERN application that allows authenticated users to manage coffee products efficiently. Users can log in securely using Firebase Authentication, add new coffee items, update existing products, and delete coffee records. The system also includes a dedicated user management page where registered users can be viewed and removed from the database. The application demonstrates real-world authentication flow, protected routing, REST API integration, and database operations.",
  stack: [
    "React",
    "React Router",
    "Tailwind CSS",
    "DaisyUI",
    "Node.js",
    "Express.js",
    "MongoDB Atlas",
    "Firebase Authentication",
    "REST API",
  ],
  liveUrl: "https://coffee-store-6e352.web.app/",
  githubUrl: "https://github.com/md-roqunuzzaman/coffee-store-client",
  
  challenges:
    "The main challenge was implementing a secure authentication flow and protecting private routes. I solved it by integrating Firebase Authentication with React Router protected routes and creating backend APIs to perform secure CRUD operations with MongoDB.",
  improvements:
    "Future improvements include adding role-based access control, product image upload, coffee category management, search and filtering features, pagination, order management, and an analytics dashboard for better store insights.",
},
];
