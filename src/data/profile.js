import profileImg from '../images/web/profile.webp';
import cncSoldering from '../images/web/cnc-soldering.webp';
import cncMechanical from '../images/web/cnc-mechanical.webp';
import robotCar from '../images/web/robot-car.webp';
import smartHome from '../images/web/smart-home.webp';
import blindStick from '../images/web/blind-stick.webp';
import proteus from '../images/web/proteus.webp';
import solidworks from '../images/web/solidworks.webp';
import portfolioShot from '../images/web/portfolio.webp';
import sprintly from '../images/web/sprintly.webp';
import paymentsStore from '../images/web/payments-store.webp';
import marketVision from '../images/web/market-vision.webp';
import restaurantPos from '../images/web/restaurant-pos.webp';
import storeNafha from '../images/web/store-nafha.webp';
import storeVolt from '../images/web/store-volt.webp';
import storeNadra from '../images/web/store-nadra.webp';
import resume from '../assets/resume.pdf';

export { profileImg, resume, cncSoldering };

export const person = {
  name: 'Mohamed Saeed',
  fullName: 'Mohamed Saeed Ibrahim Ibrahim Attia',
  first: 'Mohamed',
  last: 'Saeed',
  title: 'Mechatronics Engineer & Full-Stack Developer',
  location: 'Cairo, Egypt',
  phone: '+20 115-2371-851',
  phoneHref: 'tel:+201152371851',
  whatsapp: 'https://wa.me/201152371851',
  email: 'mohamedsaiiid1421973@gmail.com',
  site: 'https://portfolio-new-peach-iota.vercel.app',
};

export const socials = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohamed-saeed-993064418' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/MohamedHappy226' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1KSsKmCETp/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/mohamedhappy226?igsh=cnJ5cDRvbGNpNmxk' },
];

export const links = {
  morvex: 'https://morvex-engineering.pages.dev/en',
  robovance: 'https://simu-vision-core.lovable.app/',
};

export const roles = [
  'Mechatronics Engineer',
  'Full-Stack Developer',
  'AI Agents Developer',
  'Embedded Systems Engineer',
  'Backend Team Leader',
  'Robotics Developer',
  'Founder @ MORVEX',
];

export const highlights = [
  'Full-Stack Development',
  'Embedded Systems',
  'AI Agents & Automation',
  'Robotics',
  'Backend & APIs',
  'PLC & Automation',
  'WordPress',
  'IoT',
  'Mechanical Design',
  'AI / Computer Vision',
];

export const stats = [
  { value: '20+', label: 'Real projects built' },
  { value: '3', label: 'Years of freelance embedded & robotics work' },
  { value: '1.5', label: 'Years of full-stack development' },
  { value: '3.68', label: 'GPA in Mechatronics (Excellent)' },
];

export const education = {
  school: 'New Cairo Technological University',
  degree: 'Bachelor of Technology – Mechatronics Technology',
  detail: 'GPA 3.68 / 4.0 (Excellent) · Graduated June 2026',
};

export const nowCards = [
  { role: 'Web Developer', org: 'Abyar (Kuwait)', note: 'WordPress, Elementor, Next.js and Node.js' },
  { role: 'Backend Team Leader', org: 'CodeExa', note: 'API architecture, schemas and code review' },
  { role: 'Founder', org: 'MORVEX', note: 'Engineering and technology company', href: links.morvex },
  { role: 'Founder & CEO', org: 'ROBOVANCE Academy', note: 'Robotics engineering diploma', href: links.robovance },
];

/* ---------------- experience ---------------- */
export const timeline = [
  {
    type: 'Current role',
    title: 'Web Developer (WordPress & Full-Stack)',
    company: 'Abyar — Kuwait',
    location: 'Kuwait · Remote',
    date: 'Jul 2026 – Present',
    desc: 'Building and maintaining web projects for Abyar, a Kuwaiti company — WordPress pages and landing pages built with Elementor, plus full-stack features with Next.js and Node.js, coordinated remotely with the Kuwait-based team.',
    skills: ['WordPress', 'WooCommerce', 'Elementor', 'PHP', 'Technical SEO', 'Next.js', 'Node.js'],
    achievements: ['Build, edit and publish WordPress pages with Elementor', 'Turn Figma designs into bilingual Arabic and English WordPress sites', 'Run technical SEO audits and search-visibility reports for WordPress and WooCommerce sites', 'Trace product, price and stock sync problems in WooCommerce stores', 'Keep website content and pages up to date', 'Develop full-stack web features with Next.js and Node.js', 'Coordinate requirements and delivery remotely with the team'],
  },
  {
    type: 'Founder',
    title: 'Founder',
    company: 'MORVEX',
    location: 'Cairo, Egypt',
    date: 'Jun 2026 – Present',
    desc: 'Founded MORVEX, a multidisciplinary engineering and technology company that brings software, AI, embedded systems, robotics, IoT and industrial automation together to turn complex ideas into working products.',
    skills: ['Software', 'AI', 'Embedded Systems', 'Robotics', 'IoT', 'Automation'],
    achievements: ["Set the company's vision, services and engineering process", 'Lead technical strategy, product development and system integration', 'Coordinate the team from idea to deployment and support', 'Launched the MORVEX brand and website'],
    link: links.morvex,
    linkLabel: 'Visit MORVEX',
  },
  {
    type: 'Founder',
    title: 'Founder & CEO',
    company: 'ROBOVANCE Academy',
    location: 'Cairo, Egypt',
    date: 'Apr 2026 – Present',
    desc: 'Founded ROBOVANCE, an engineering academy that prepares future robotics engineers through a 9-month, 7-level diploma covering embedded systems, industrial and medical robotics, AI, computer vision, control systems and ROS2 — built on real hardware and project-based learning.',
    skills: ['Robotics', 'Embedded Systems', 'AI & Computer Vision', 'ROS2', 'Curriculum Design'],
    achievements: ['Designed a 9-month, 7-level robotics engineering diploma', 'Built a project-based program with 25+ engineering projects', 'Run small live cohorts with a 1:7 mentor ratio', 'Lead program development, content planning and operations'],
    link: links.robovance,
    linkLabel: 'Visit ROBOVANCE',
  },
  {
    type: 'Team leadership',
    title: 'Backend Team Leader',
    company: 'CodeExa',
    location: 'Egypt',
    date: '2026 – Present',
    desc: 'Leading the backend team at CodeExa — owning API architecture and database design, breaking work down across the team, reviewing pull requests, and making sure features ship to production on time.',
    skills: ['Team Leadership', 'Backend Architecture', 'REST APIs', 'Code Review', 'Node.js', 'Databases'],
    achievements: ['Led and mentored the backend development team', 'Defined API architecture and database schema standards', 'Ran code reviews and raised overall code quality', 'Coordinated delivery between backend and frontend'],
  },
  {
    type: 'Work experience',
    title: 'Full-Stack Developer',
    company: 'CodeExa & Freelance',
    location: 'Cairo, Egypt',
    date: '2025 – Present · 1.5 years',
    desc: 'Building complete web applications and AI agents end to end — React and Next.js front ends, Node.js REST APIs, relational database design, authentication, online payment integration, and AI agents, using Claude Code and Codex to build, test and review code.',
    skills: ['React', 'Next.js', 'Node.js', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'Stripe', 'AI Agents', 'Claude Code', 'Codex'],
    achievements: ['Delivered full-stack e-commerce platforms end to end', 'Integrated secure online payment and checkout flows', 'Built complete AI agents from agent logic to deployment', 'Designed relational schemas and REST APIs', 'Use Claude Code and Codex to build, test and review code'],
  },
  {
    type: 'Freelance',
    title: 'Freelance Embedded Systems & Robotics Developer',
    company: 'Self-employed',
    location: 'Cairo, Egypt',
    date: '2023 – Present · 3 years',
    desc: 'Delivering embedded systems and robotics projects for clients and student teams — microcontroller firmware, sensor and motor integration, circuit design and simulation, and hands-on hardware debugging.',
    skills: ['Embedded C', 'Arduino', 'ESP32', 'Robotics', 'Sensors', 'Motor Drivers', 'Proteus'],
    achievements: ['Delivered 3 years of embedded and robotics projects for clients', 'Built firmware for Arduino and ESP32 based systems', 'Designed and simulated circuits before hardware build', 'Handled clients end to end from requirements to delivery'],
  },
  {
    type: 'Internship',
    title: 'Tech4Rail Technical Training Program',
    company: 'Siemens Mobility',
    location: 'Cairo, Egypt',
    date: '2026',
    desc: "Selected for Siemens Mobility's Tech4Rail technical program, gaining practical exposure to industrial engineering, automation and real-world engineering systems in a professional industrial environment.",
    skills: ['Industrial Engineering', 'Automation', 'Engineering Workflows'],
    achievements: ["Selected for Siemens' technical training program", 'Learned professional engineering workflows', 'Applied academic knowledge to real engineering problems'],
  },
  {
    type: 'Teaching',
    title: 'Technical Lecturer / Instructor',
    company: 'GUC · Canadian University in Egypt (CUE) · AASTMT',
    location: 'Cairo, Egypt',
    date: '2025 – 2026',
    desc: 'Delivered technical lectures and hands-on training to university students at the German University in Cairo, the Canadian University in Egypt and the Arab Academy for Science, Technology & Maritime Transport.',
    skills: ['Teaching', 'Technical Lectures', 'Hands-on Training', 'Presentation'],
    achievements: ['Lectured at three universities', 'Linked engineering theory to practical applications', 'Ran hands-on training sessions for students'],
  },
  {
    type: 'Graduation project',
    title: 'Automated CNC Soldering Machine',
    company: 'Graduation Project',
    location: 'New Cairo Technological University',
    date: '2025 – 2026',
    desc: 'Designed and developed a CNC soldering and dispensing machine combining mechanical design, embedded control, motion system, and automation concepts.',
    skills: ['CNC', 'Arduino Nano', 'SolidWorks', 'Stepper Motors', 'Automation'],
    achievements: ['Designed full mechanical structure', 'Built X-Y-Z motion control concept', 'Integrated soldering and dispensing logic', 'Reduced manual PCB assembly effort'],
  },
  {
    type: 'Work experience',
    title: 'Sales Account Manager / Team Leader',
    company: 'SoftTrend',
    location: 'Maadi, Egypt',
    date: '2025 – 2026',
    desc: 'Managed B2B IT solution sales for Gulf clients, built long-term client relationships, and achieved communication and sales KPIs.',
    skills: ['B2B Sales', 'Cybersecurity', 'Client Management', 'Negotiation', 'CRM'],
    achievements: ['Handled Gulf clients professionally', 'Built long-term client relationships', 'Improved communication and follow-up process', 'Combined technical knowledge with sales skills'],
  },
  {
    type: 'Sales experience',
    title: 'Retail Sales Experience',
    company: 'Town Team / Tie House / Zara / Pull&Bear',
    location: 'Cairo, Egypt',
    date: 'Previous years',
    desc: 'Worked in customer-facing sales roles, developing strong communication, negotiation, customer handling, and problem-solving skills.',
    skills: ['Sales', 'Customer Service', 'Communication', 'Negotiation', 'Teamwork'],
    achievements: ['Gained strong customer handling experience', 'Improved persuasion and presentation skills', 'Worked under pressure and sales targets', 'Built confidence in professional communication'],
  },
  {
    type: 'Training',
    title: 'Automotive Mechanics Training',
    company: 'Arab Contractors Company',
    location: 'Egypt',
    date: '2024',
    desc: 'Practical workshop training focused on engine assembly, disassembly, and automotive mechanical systems.',
    skills: ['Automotive', 'Mechanical Systems', 'Engine Assembly', 'Workshop'],
    achievements: ['Practiced engine assembly and disassembly', 'Understood automotive mechanical systems', 'Improved hands-on workshop skills', 'Connected theory with practical mechanics'],
  },
  {
    type: 'Course',
    title: 'Embedded Systems & Robotics Training',
    company: 'Zagazig University / IEEE Cairo University',
    location: 'Egypt',
    date: '2024 – 2025',
    desc: 'Completed practical training in embedded systems, robotics, microcontrollers, sensors, motors, and real hardware debugging.',
    skills: ['Embedded C', 'Arduino', 'ESP32', 'Sensors', 'Robotics'],
    achievements: ['Worked with microcontrollers and sensors', 'Built embedded and robotics tasks', 'Practiced hardware debugging', 'Improved C/C++ embedded programming'],
  },
  {
    type: 'Course',
    title: 'PLC & Classic Control',
    company: 'Zagazig University',
    location: 'Egypt',
    date: '2025',
    desc: 'Studied PLC programming, ladder logic, classic control, timers, counters, and industrial control sequences.',
    skills: ['PLC', 'Ladder Logic', 'Classic Control', 'Timers', 'Counters'],
    achievements: ['Designed ladder logic tasks', 'Practiced motor control circuits', 'Worked with timers and counters', 'Understood industrial automation basics'],
  },
  {
    type: 'Program',
    title: 'Entrepreneurship & Innovation Program',
    company: 'ITIDA / TIEC',
    location: 'Egypt',
    date: '2025',
    desc: 'Completed a 45-hour entrepreneurship and innovation program focused on developing a final project for a potential startup.',
    skills: ['Entrepreneurship', 'Innovation', 'Startup Thinking', 'Presentation'],
    achievements: ['Completed 45-hour certified program', 'Developed startup project thinking', 'Improved presentation and planning', 'Learned business model fundamentals'],
  },
];

export const certificates = [
  { title: 'AI & Data Science Diploma', issuer: 'Dotpy', date: 'May 2025', file: '/certificates/dotpy-ai-datascience.pdf', tags: ['AI', 'Data Science', 'Python'] },
  { title: 'Elements of AI — Tech Pathways MENA', issuer: 'Village Capital & University of Helsinki, supported by Google.org', date: '2025', file: '/certificates/elements-of-ai-google.pdf', tags: ['AI', 'Google.org', 'MinnaLearn'] },
  { title: 'Skill Lync Automotive Electronics Workshop', issuer: 'Skill Lync', date: 'June 2025', file: '/certificates/skill-lync.jpg', tags: ['Automotive', 'Electronics', 'Workshop'] },
  { title: 'Software Testing Diploma', issuer: 'WE Telecom Egypt', date: 'Sep 2025', file: '/certificates/we-testing.png', tags: ['Testing', 'Software', 'Quality'] },
  { title: 'ITIDA Entrepreneurship Program', issuer: 'ITIDA / TIEC', date: '2025', file: '/certificates/itida.jpg', tags: ['Entrepreneurship', 'Innovation', 'Startup'] },
  { title: 'Kaspersky Small Office Security', issuer: 'Kaspersky', date: 'Oct 2025', file: '/certificates/kaspersky-ksos.pdf', tags: ['Sales', 'Cybersecurity'] },
  { title: 'Kaspersky Partner Onboarding Program', issuer: 'Kaspersky', date: 'Oct 2025', file: '/certificates/kaspersky-onboarding.pdf', tags: ['Partner', 'Sales', 'Security'] },
  { title: 'Kaspersky Endpoint Security for Business', issuer: 'Kaspersky', date: 'Oct 2025', file: '/certificates/kaspersky-s02.pdf', tags: ['Endpoint', 'Business', 'Security'] },
  { title: 'Kaspersky Next', issuer: 'Kaspersky', date: 'Oct 2025', file: '/certificates/kaspersky-s19.pdf', tags: ['Security', 'Sales'] },
  { title: 'Kaspersky Endpoint Security Cloud', issuer: 'Kaspersky', date: 'Oct 2025', file: '/certificates/kaspersky-s40.pdf', tags: ['Cloud', 'Endpoint', 'Security'] },
];

/* ---------------- projects ---------------- */
const GH = 'https://github.com/MohamedHappy226';
const DRIVE_EMBEDDED = 'https://drive.google.com/drive/folders/1SIwP9Lb0r3mBJOGGr_5jDptvSghBQjlr?usp=sharing';
const DRIVE_MECHANICAL = 'https://drive.google.com/drive/folders/10jUQACMVbql1DyBvWCDTuXT6BONGsCc0?usp=sharing';

export const projectCats = {
  embedded: 'Embedded & Robotics',
  mechanical: 'Mechanical design',
  web: 'Full-stack web',
  ai: 'AI & computer vision',
  stores: 'Arabic stores',
};

export const projects = [
  {
    id: 'cnc-soldering',
    title: 'Automated CNC Soldering Machine',
    tag: 'Graduation project',
    cat: 'mechanical',
    image: cncSoldering,
    desc: 'Automated CNC soldering and dispensing machine integrating mechanical design, embedded control, and automation concepts.',
    tech: ['CNC', 'Arduino Nano', 'Stepper Motors', 'SolidWorks', 'Embedded'],
    drive: DRIVE_MECHANICAL,
  },
  {
    id: 'market-vision',
    title: 'AI Supermarket Product Classifier',
    tag: 'AI / ML',
    cat: 'ai',
    image: marketVision,
    desc: 'A convolutional neural network that recognises supermarket products from a photo across 81 grocery items — naming the exact product, its product type, and its aisle. MobileNetV3 fine-tuned in PyTorch to 74.8% exact-product and 96% top-5 accuracy, then exported to ONNX so the live demo runs entirely in your browser: no server, no upload, ~55 ms per photo.',
    tech: ['Python', 'PyTorch', 'CNN', 'Transfer Learning', 'ONNX', 'FastAPI'],
    code: `${GH}/market-vision-ai`,
    live: 'https://market-vision-ten.vercel.app',
  },
  {
    id: 'sprintly',
    title: 'Sprintly — Sneaker E-Commerce Store',
    tag: 'Full stack',
    cat: 'web',
    image: sprintly,
    desc: 'A complete sneaker store built end to end: product catalog with filtering, product pages with size and colour options, a persisted cart, user accounts, and full order history backed by a relational database.',
    tech: ['Next.js', 'React', 'Prisma', 'Tailwind', 'Auth.js'],
    code: `${GH}/sprintly-sneaker-store`,
    live: 'https://sprintly-store.vercel.app',
  },
  {
    id: 'cnc-mechanical',
    title: 'CNC Mechanical System',
    tag: 'Mechanical',
    cat: 'mechanical',
    image: cncMechanical,
    desc: 'Mechanical structure and motion system for the CNC soldering machine with practical manufacturing considerations.',
    tech: ['SolidWorks', 'CNC', 'Motion'],
    drive: DRIVE_MECHANICAL,
  },
  {
    id: 'payments-store',
    title: 'Online Payment Store & Checkout System',
    tag: 'Payments',
    cat: 'web',
    image: paymentsStore,
    desc: 'An e-commerce store focused on the online payment flow — Stripe Checkout integration, secure card payments, webhook-driven order confirmation, and an order and invoice history for every customer.',
    tech: ['Next.js', 'Stripe', 'Webhooks', 'Prisma', 'PostgreSQL'],
    code: `${GH}/maren-payment-store`,
  },
  {
    id: 'restaurant-pos',
    title: 'Restaurant & Cafe Accounting System',
    tag: 'POS / Accounting',
    cat: 'web',
    image: restaurantPos,
    desc: 'A point-of-sale and accounting system for restaurants and cafes: full menu management, order entry for dine-in, takeaway and delivery, printable invoices with discounts, service and tax, expense tracking, and daily sales and profit reports.',
    tech: ['Next.js', 'Prisma', 'SQLite', 'Tailwind', 'RTL Arabic'],
    code: `${GH}/daftar-restaurant-pos`,
  },
  {
    id: 'robot-car',
    title: 'Autonomous Robot Car',
    tag: 'Robotics',
    cat: 'embedded',
    image: robotCar,
    desc: 'Arduino-based robot car platform using motor driver, relay control, and sensors for movement and automation tasks.',
    tech: ['Arduino', 'Robotics', 'L298N', 'Sensors'],
    drive: DRIVE_EMBEDDED,
  },
  {
    id: 'smart-home',
    title: 'Smart Home Automation System',
    tag: 'Automation',
    cat: 'embedded',
    image: smartHome,
    desc: 'Bluetooth-based smart home automation using Arduino, HC-05 module, and relays to control lights and fans.',
    tech: ['Arduino', 'HC-05', 'Relay', 'Automation'],
    drive: DRIVE_EMBEDDED,
  },
  {
    id: 'blind-stick',
    title: 'Smart Blind Stick',
    tag: 'Embedded',
    cat: 'embedded',
    image: blindStick,
    desc: 'Assistive embedded system using sensors and electronics to help visually impaired users detect obstacles.',
    tech: ['Arduino', 'Sensors', 'Embedded'],
    drive: DRIVE_EMBEDDED,
  },
  {
    id: 'proteus',
    title: 'Proteus Circuit Simulations',
    tag: 'Proteus',
    cat: 'embedded',
    image: proteus,
    desc: 'Collection of electronic circuit simulations including motor drivers, embedded circuits, and control systems.',
    tech: ['Proteus', 'Simulation', 'Electronics'],
    drive: DRIVE_EMBEDDED,
  },
  {
    id: 'solidworks',
    title: 'SolidWorks Mechanical Designs',
    tag: 'SolidWorks',
    cat: 'mechanical',
    image: solidworks,
    desc: 'Mechanical parts, assemblies, drawings, and design work created using SolidWorks.',
    tech: ['SolidWorks', 'Assembly', 'Drawing'],
    drive: DRIVE_MECHANICAL,
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    tag: 'Front end',
    cat: 'web',
    image: portfolioShot,
    desc: 'The site you are on: a single-page React and Vite portfolio with a live three.js model of my CNC soldering machine, a PID oscilloscope, a serial-console simulator, site search, light and dark themes, and an EmailJS contact form.',
    tech: ['React', 'Vite', 'three.js', 'EmailJS'],
    code: `${GH}/portfolio-new`,
    live: 'https://portfolio-new-peach-iota.vercel.app',
  },
  {
    id: 'store-nafha',
    title: 'نفحة — متجر عطور ودهن عود',
    tag: 'E-commerce demo',
    cat: 'stores',
    rtl: true,
    market: 'السوق السعودي',
    image: storeNafha,
    desc: 'نموذج متجر عربي فاخر للعطور ودهن العود، بهوية موجهة للسوق السعودي وتجربة تسوق RTL كاملة ومتوافقة مع الموبايل.',
    tech: ['Arabic RTL', 'Responsive', 'Product Variants', 'Cart'],
    live: 'https://arabic-stores-demo.vercel.app/nafha/',
  },
  {
    id: 'store-volt',
    title: 'فولت — متجر إلكترونيات وإكسسوارات',
    tag: 'E-commerce demo',
    cat: 'stores',
    rtl: true,
    market: 'السوق المصري',
    image: storeVolt,
    desc: 'نموذج متجر إلكترونيات وإكسسوارات موجه للسوق المصري، يتضمن تصفح المنتجات والفلاتر والسلة وإتمام الطلب.',
    tech: ['Arabic RTL', 'Filtering', 'Side Cart', 'Coupons'],
    live: 'https://arabic-stores-demo.vercel.app/volt/',
  },
  {
    id: 'store-nadra',
    title: 'نضرة — متجر عناية بالبشرة',
    tag: 'E-commerce demo',
    cat: 'stores',
    rtl: true,
    market: 'السوق الإماراتي',
    image: storeNadra,
    desc: 'نموذج متجر لمنتجات العناية بالبشرة بهوية هادئة موجهة للسوق الإماراتي، مع صفحة منتج وسلة وكوبونات وشراء متجاوب.',
    tech: ['Arabic RTL', 'Mobile First', 'Product Options', 'Checkout'],
    live: 'https://arabic-stores-demo.vercel.app/nadra/',
  },
];

/* ---------------- services ---------------- */
export const services = [
  { icon: 'chip', title: 'Embedded Systems Development', desc: 'Designing and programming Arduino, ESP32, sensors, actuators, and control circuits for real engineering applications.', tech: ['Arduino', 'ESP32', 'Sensors', 'C/C++'], features: ['Sensor integration', 'Motor control', 'Relay control', 'Embedded C programming', 'Hardware troubleshooting'] },
  { icon: 'cogs', title: 'Automation & PLC Projects', desc: 'Building automation solutions using PLC logic, control sequences, alarms, and industrial simulation tools.', tech: ['PLC', 'TIA Portal', 'Ladder Logic', 'Automation'], features: ['PLC ladder design', 'Control sequences', 'Timers and counters', 'Industrial automation logic', 'System testing'] },
  { icon: 'robot', title: 'Robotics Projects', desc: 'Developing robotics systems including robot cars, line followers, motor drivers, and sensor-based navigation.', tech: ['Robotics', 'L298N', 'Motors', 'PID'], features: ['Robot car systems', 'Line follower control', 'Motor driver circuits', 'Obstacle detection', 'Motion control'] },
  { icon: 'compass', title: 'Mechanical Design', desc: 'Creating mechanical parts, assemblies, drawings, and machine concepts using SolidWorks.', tech: ['SolidWorks', 'Assembly', 'Drawing', '3D Design'], features: ['3D modeling', 'Assembly design', 'Engineering drawings', 'Mechanical structure planning', 'Design documentation'] },
  { icon: 'bolt', title: 'Proteus Circuit Simulation', desc: 'Designing and simulating electronic circuits before hardware implementation to reduce errors and improve reliability.', tech: ['Proteus', 'Electronics', 'Simulation', 'PCB'], features: ['Arduino simulation', 'Motor driver circuits', 'Relay circuits', 'Power circuits', 'Circuit debugging'] },
  { icon: 'laptop', title: 'Full-Stack Web Development', desc: 'Building complete web applications end to end, from responsive React interfaces to the database behind them.', tech: ['React', 'Next.js', 'Tailwind', 'TypeScript'], features: ['Responsive user interfaces', 'Dashboards and admin panels', 'E-commerce stores', 'Authentication and user accounts', 'Deployment and hosting'] },
  { icon: 'server', title: 'Backend & API Development', desc: 'Designing REST APIs, relational databases, and online payment flows, with a team-lead level focus on clean architecture.', tech: ['Node.js', 'Prisma', 'PostgreSQL', 'Stripe'], features: ['REST API design', 'Database schema design', 'Online payment integration', 'Authentication and security', 'Code review and team leadership'] },
  { icon: 'brain', title: 'AI & Computer Vision', desc: 'Training and deploying image classification models that recognise and categorise products from photos.', tech: ['Python', 'PyTorch', 'OpenCV', 'FastAPI'], features: ['Product detection and classification', 'Custom CNN model training', 'Dataset preparation and labeling', 'Model accuracy evaluation', 'Prediction API and demo UI'] },
  { icon: 'agent', title: 'AI Agents & Automation', desc: 'Building complete AI agents end to end, from the agent logic to API integrations, workflow automation and deployment.', tech: ['AI Agents', 'Claude Code', 'Codex', 'n8n / Make'], features: ['Custom AI agents for business tasks', 'API and webhook integrations', 'Workflow automation with n8n / Make', 'Voice AI with ElevenLabs', 'Testing and deployment'] },
  { icon: 'bag', title: 'WooCommerce Store Design', desc: 'Redesigning Arabic WooCommerce stores into fast, mobile-first shopping experiences that match the brand and target market.', tech: ['WooCommerce', 'WordPress', 'RTL Arabic', 'Responsive Design'], features: ['Home, category, product, cart and checkout pages', 'Custom product cards, filters and navigation', 'Arabic / English and RTL support', 'Performance and mobile optimisation', 'Two revision rounds and post-launch support'] },
  { icon: 'doc', title: 'Technical Documentation', desc: 'Preparing clear reports, project documentation, wiring diagrams, calculations, and presentation-ready engineering files.', tech: ['Reports', 'PDF', 'Diagrams', 'Documentation'], features: ['Project reports', 'Wiring diagrams', 'Calculation sheets', 'Presentation content', 'Portfolio documentation'] },
];

/* ---------------- skills, laid out as a pinout ---------------- */
const S = (name, level, desc) => ({ name, level, desc });
export const skillBlocks = [
  {
    id: 'embedded',
    name: 'Embedded',
    skills: [
      S('Arduino', 'Expert', 'Sensors, motors, relays, control logic, and practical embedded projects.'),
      S('ESP32', 'Advanced', 'Wi-Fi, camera modules, IoT tests, and embedded connectivity.'),
      S('Sensors Integration', 'Expert', 'Working with temperature, ultrasonic, IR, and analog sensors in real systems.'),
      S('Motor Drivers', 'Advanced', 'Controlling DC motors, relays, and actuators using drivers and PWM.'),
      S('Proteus', 'Expert', 'Circuit simulation, Arduino testing, motor drivers, and relay circuits.'),
    ],
  },
  {
    id: 'code',
    name: 'Programming',
    skills: [S('C / C++', 'Expert', 'Embedded logic, microcontroller programming, and project control code.'), S('Python', 'Advanced', 'Automation scripts, AI basics, image processing, and data handling.'), S('TypeScript', 'Intermediate', 'Typed React and Next.js code for safer, easier-to-maintain front ends.')],
  },
  {
    id: 'auto',
    name: 'Automation & control',
    skills: [
      S('PLC', 'Advanced', 'Ladder logic, timers, counters, alarms, and industrial control sequences.'),
      S('SCADA / WinCC', 'Intermediate', 'HMI screens, tags, alarms, monitoring, and operator interface design.'),
      S('HMI Design', 'Advanced', 'Designing operator interfaces, alarms, dashboards, and monitoring systems.'),
      S('Industrial Automation', 'Advanced', 'PLC + SCADA integration, industrial processes, and real control systems.'),
      S('Control Systems', 'Advanced', 'PID control, system response, transfer functions, and stability analysis.'),
      S('MATLAB / Simulink', 'Advanced', 'Control systems, response analysis, root locus, PID, and simulations.'),
    ],
  },
  {
    id: 'mech',
    name: 'Mechanical & robotics',
    skills: [S('SolidWorks', 'Advanced', '3D modeling, assemblies, mechanical parts, drawings, and CNC concepts.'), S('Robotics', 'Advanced', 'Robot cars, line followers, motor drivers, sensors, and motion control.'), S('Project Design', 'Expert', 'Designing complete systems from idea to implementation.'), S('System Integration', 'Expert', 'Integrating hardware, software, sensors, and control into complete systems.')],
  },
  {
    id: 'front',
    name: 'Front end',
    skills: [
      S('React', 'Advanced', 'Component-based UIs, hooks, routing, and responsive web interfaces.'),
      S('Next.js', 'Advanced', 'App Router, server components, API routes, and production builds.'),
      S('Tailwind CSS', 'Advanced', 'Utility-first styling, responsive layouts, and modern dark UI design.'),
      S('WordPress & Elementor', 'Advanced', 'Building and updating websites and landing pages with Elementor, plus WooCommerce stores.'),
    ],
  },
  {
    id: 'back',
    name: 'Backend',
    skills: [
      S('Node.js', 'Advanced', 'REST APIs, authentication, server logic, and backend services.'),
      S('REST APIs', 'Advanced', 'Endpoint design, validation, error handling, and API documentation.'),
      S('SQL & Prisma', 'Advanced', 'Relational schema design, migrations, and type-safe database queries.'),
      S('PostgreSQL', 'Intermediate', 'Relational data modeling, indexing, and production database work.'),
      S('Online Payments', 'Intermediate', 'Stripe checkout, secure card payments, and webhook-driven orders.'),
    ],
  },
  {
    id: 'ai',
    name: 'AI & agents',
    skills: [
      S('AI Agents', 'Advanced', 'Building complete AI agents end to end, from agent logic to API integrations and deployment.'),
      S('Claude Code', 'Advanced', 'Daily AI-assisted development: building features, writing tests, debugging and code review.'),
      S('OpenAI Codex', 'Advanced', 'Using Codex to scaffold features, run tests and review code alongside Claude Code.'),
      S('PyTorch', 'Intermediate', 'Training CNN models, evaluation metrics, and image classification.'),
      S('Computer Vision', 'Intermediate', 'Image preprocessing, object detection, and product classification models.'),
      S('ElevenLabs', 'Intermediate', 'Voice AI: text-to-speech and voice features for AI agents.'),
    ],
  },
  {
    id: 'tools',
    name: 'Tools & teamwork',
    skills: [S('GitHub', 'Intermediate', 'Uploading projects, version control, repositories, and portfolio code.'), S('n8n & Make', 'Intermediate', 'Workflow automations that connect apps, APIs and webhooks.'), S('Team Leadership', 'Advanced', 'Leading a backend team, running code reviews, planning and delivering tasks.'), S('Problem Solving', 'Expert', 'Debugging hardware/software issues and finding practical engineering solutions.')],
  },
];

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'how', label: 'How I build' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'morvex', label: 'MORVEX projects' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'lab', label: 'Lab' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];
