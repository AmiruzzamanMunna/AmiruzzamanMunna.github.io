/**
 * ALL WEBSITE TEXT LIVES IN THIS FILE.
 * Edit anything here, commit, push — the site rebuilds itself on GitHub.
 */

export const site = {
  name: "Md. Amiruzzaman Bin Ali",
  shortName: "Amiruzzaman",
  initials: "MA",
  role: "Zoho Developer & Backend Engineer",
  url: "https://amiruzzamanmunna.github.io",
  /** Your photos (in public/images). Set `photo` to null to show the "MA" monogram instead. */
  photo: {
    avatar: "/images/profile-avatar.jpg",
    portrait: "/images/profile-portrait.jpg",
    alt: "Portrait of Md. Amiruzzaman Bin Ali",
  } as { avatar: string; portrait: string; alt: string } | null,
  title: "Md. Amiruzzaman Bin Ali | Zoho Developer & Backend Engineer",
  description:
    "Zoho developer and backend engineer. I customise Zoho CRM and Books, write Deluge, build Laravel backends and connect systems through APIs.",
  keywords: [
    "Zoho Developer",
    "Zoho CRM Customization",
    "Deluge Developer",
    "Zoho Books Integration",
    "Laravel Developer",
    "PHP Backend Developer",
    "REST API Integration",
    "Business Process Automation",
    "Bangladesh",
  ],
};

export const contact = {
  email: "munna.ak17@gmail.com",
  /** Set to a string like "+880 1621920461" to show your phone / WhatsApp. null = hidden. */
  phone: null as string | null,
  linkedin: "https://www.linkedin.com/in/amiruzzaman-munna-5104a5153",
  github: "https://github.com/AmiruzzamanMunna",
  location: "Gazipur, Bangladesh",
  /**
   * Contact form delivery — fill in ONE of these to receive messages straight in your inbox.
   * web3formsKey: free access key from https://web3forms.com (enter your email, the key is emailed to you).
   *               It is designed to be public, so it is safe to keep in this file.
   * formspreeId:  alternative — the ID from https://formspree.io/f/<id>.
   * Both null -> the form opens the visitor's email app / Gmail with the message pre-filled.
   */
  web3formsKey: null as string | null,
  formspreeId: "mpprddpa" as string | null,
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  greeting: "Hi, I'm Md. Amiruzzaman",
  headline: "I build Zoho solutions and backend systems that make businesses run smoother.",
  subheadline:
    "Zoho CRM, Books and Deluge, plus PHP and Laravel backends, connected through clean API integrations. I turn messy business processes into automated systems people actually like using.",
  primaryCta: { label: "Hire Me", href: "#contact" },
  secondaryCta: { label: "View My Work", href: "#projects" },
  trust: ["Zoho CRM", "Zoho Books", "Deluge", "Laravel", "REST APIs"],
};

export const about = {
  heading: "About Me",
  paragraphs: [
    "I'm a software engineer based in Gazipur, Bangladesh, working mainly in the Zoho ecosystem and backend development.",
    "In my current role, I customise Zoho CRM, Books, Desk and Projects, write Deluge functions for business logic, build widgets with the JS SDK, and develop plugins and Portal Shell solutions. When a business needs more than Zoho alone, I build the backend in PHP and Laravel and connect systems through REST APIs and webhooks.",
    "Before focusing on Zoho, I built complete systems from the ground up, including an e-commerce and inventory management platform and a school management system.",
    "What I enjoy most is sitting with a business, understanding how its work really flows, and turning that into a clean, automated system.",
  ],
  facts: [
    { label: "Based in", value: "Gazipur, Bangladesh", icon: "pin" },
    { label: "Works with", value: "Clients worldwide (remote)", icon: "globe" },
    { label: "Focus", value: "Zoho, backend systems, integrations", icon: "target" },
    { label: "Education", value: "BSc in Computer Science & Engineering", icon: "cap" },
  ],
} as const;

export const services = {
  heading: "What I Can Do For You",
  intro: "Whether you're setting up Zoho for the first time or need it to do more, I can help.",
  items: [
    {
      icon: "crm",
      title: "Zoho CRM Customization",
      text: "Custom modules, fields, layouts, validation rules, workflows and Blueprints, set up around how your team actually works.",
    },
    {
      icon: "automation",
      title: "Deluge Development & Automation",
      text: "Custom functions, scheduled tasks and workflow automation that remove repetitive manual work and keep your data accurate.",
    },
    {
      icon: "finance",
      title: "Zoho Books & Finance Integration",
      text: "Connect CRM with Zoho Books so quotes, invoices and customer records stay in sync without double entry.",
    },
    {
      icon: "api",
      title: "API & Third-Party Integrations",
      text: "Connect Zoho with your other tools through REST APIs and webhooks, from payment and accounting tools to telephony and custom apps.",
    },
    {
      icon: "widget",
      title: "Zoho Widgets & Extensions",
      text: "Custom widgets built with the Zoho JS SDK, plus plugin and Portal Shell development when standard features aren't enough.",
    },
    {
      icon: "backend",
      title: "Custom Backend Development",
      text: "PHP and Laravel backends, admin panels and APIs for businesses that need a custom system alongside or beyond Zoho.",
    },
  ],
  cta: {
    text: "Not sure what you need? Tell me about your problem and I'll suggest the simplest solution.",
    label: "Book a Free Consultation",
    href: "#contact",
  },
} as const;

export const process = {
  heading: "How I Work",
  steps: [
    { title: "Understand", text: "We talk through your business process and what's slowing you down." },
    { title: "Plan", text: "I map out the solution in plain language, with a clear scope and timeline." },
    { title: "Build", text: "I develop and test the solution, sharing regular progress updates." },
    { title: "Deliver & support", text: "I hand it over with documentation and stay available for fixes and improvements." },
  ],
};

export const skills = {
  heading: "Skills & Tools",
  groups: [
    {
      title: "Zoho Platform",
      items: ["Zoho CRM", "Zoho Books", "Zoho Desk", "Zoho Projects", "Deluge", "Zoho JS SDK (widgets)", "Portal Shell", "Zoho APIs"],
    },
    { title: "Backend", items: ["PHP", "Laravel", "Django", "Python", "REST API design"] },
    { title: "Frontend", items: ["JavaScript", "React", "Next.js", "Bootstrap", "jQuery", "AJAX"] },
    { title: "Databases", items: ["MySQL", "NoSQL"] },
    { title: "Tools & Automation", items: ["Git & GitHub", "n8n", "Webhooks", "Query optimisation"] },
  ],
};

export const projects = {
  heading: "Selected Work",
  intro: "A few examples of the kinds of systems I build. Client names are kept private.",
  items: [
    {
      cover: "crm",
      type: "Zoho development",
      title: "Zoho CRM & Books Customization",
      text: "Customised Zoho CRM, Books, Desk and Projects for business clients and wrote Deluge functions to automate their processes.",
      tech: ["Zoho CRM", "Zoho Books", "Deluge", "Zoho APIs"],
      link: null as string | null,
    },
    {
      cover: "widgets",
      type: "Zoho extensions",
      title: "Zoho Widgets, Plugins & Portal Shell",
      text: "Built custom widgets with the Zoho JS SDK and worked with the ZPortals team on plugin and Portal Shell development.",
      tech: ["JavaScript", "Zoho JS SDK", "Deluge"],
      link: null as string | null,
    },
    {
      cover: "commerce",
      type: "Custom backend system",
      title: "E-commerce & Inventory Management System",
      text: "Built an in-house system for clients to manage products, track stock and process orders, with REST APIs for data exchange.",
      tech: ["PHP", "Laravel", "MySQL", "REST APIs"],
      link: null as string | null,
    },
    {
      cover: "school",
      type: "Multi-tenant SaaS · Laravel + React",
      title: "School Management System",
      text: "A multi-tenant platform for schools and colleges, with an owner panel for institutions and subscriptions, a school admin panel and a parent portal. It covers admissions, attendance, timetables, exams and results, fees, accounting, HR and payroll, library, transport and hostel, with role-based permissions and audit logs.",
      tech: ["Laravel 12", "React", "TypeScript", "MySQL", "REST APIs", "Tailwind CSS"],
      link: null as string | null,
    },
  ],
} as const;

export const experience = {
  heading: "Experience",
  items: [
    {
      role: "Software Engineer",
      company: "Softanis",
      text: "Zoho customisation (CRM, Books, Desk, Projects), Deluge development, JS SDK widgets, Portal Shell and plugin work with the ZPortals team, and PHP/Laravel backend services with API integrations.",
      current: true,
    },
    {
      role: "Backend Developer",
      company: "Krazy IT",
      text: "Built an e-commerce and inventory management system and REST API services.",
      current: false,
    },
    {
      role: "Software Developer",
      company: "Online Network Engineering Limited",
      text: "Developed a school management system with REST API integrations.",
      current: false,
    },
    {
      role: "Junior Web Developer",
      company: "Makers",
      text: "Contributed to web application design and development with Laravel and MySQL.",
      current: false,
    },
  ],
};

export const education = {
  heading: "Education",
  items: [
    {
      degree: "BSc in Computer Science & Engineering",
      school: "International University of Business Agriculture and Technology (IUBAT)",
    },
  ],
};

export const contactSection = {
  heading: "Let's Work Together",
  text: "Have a Zoho project, an integration or a backend system in mind? Send me a message and I'll get back to you within one business day.",
  needs: ["Zoho CRM", "Deluge/Automation", "Integration", "Backend Development", "Other"],
  button: "Send Message",
};
