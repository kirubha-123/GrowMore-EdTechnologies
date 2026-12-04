export const siteConfig = {
  name: "GROWMORE EDTECHNOLOGIES",
  shortName: "GrowMore",
  tagline: "GROW WITH GROWMORE",
  description:
    "Helping students and businesses transform ideas into real-world software solutions through innovation, internships, and technology.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  contact: {
    address:
      "L-194, Venkatapura, Santhosapuram, Sector 6, HSR Layout, Bengaluru, Karnataka 560102",
    phone: "7975391823",
    email: "hr.growmoreedtechnologies@gmail.com",
    googleMapsUrl: "https://maps.app.goo.gl/nQostTJ6knX8ZnMS6?g_st=iw",
  },
  divisions: [
    {
      id: "technologies",
      name: "GROWMORE TECHNOLOGIES",
      shortTitle: "Technologies",
      tagline: "Software Engineering & AI Systems",
      description:
        "From startup MVPs to enterprise-grade internal tools, we design and develop secure, scalable, beautiful products that automate workflows and unlock measurable value.",
      href: "/services",
      highlights: [
        "Web, Mobile & SaaS Development",
        "AI Development & Cloud Services",
        "UI/UX Design & E-Commerce",
        "Custom Software & API Integrations",
      ],
    },
    {
      id: "academy",
      name: "GROWMORE ACADEMY",
      shortTitle: "Academy",
      tagline: "Internships, Training & Career Growth",
      description:
        "Course-based internship programs and structured training cohorts with mentorship, certificates, and practical live projects.",
      href: "/internships",
      highlights: [
        "11 Course-Based Internship Tracks",
        "3 Structured Training Programs",
        "Online & Offline Learning Modes",
        "Mentor Reviews & Certificates",
      ],
    },
    {
      id: "digital",
      name: "GROWMORE DIGITAL",
      shortTitle: "Digital",
      tagline: "Enterprise & Business Automation Systems",
      description:
        "Domain-focused CRM, ERP, inventory, hospital management, college portals, and GST-ready billing platforms.",
      href: "/services#digital-solutions",
      highlights: [
        "CRM & ERP Solutions",
        "Inventory & Billing Software",
        "Hospital & College Management",
        "Workflow & Business Automation",
      ],
    },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    {
      label: "Internships",
      href: "/internships",
      children: [
        { label: "All Internships & Courses", href: "/internships" },
        { label: "Training Programs", href: "/training" },
        { label: "Academy Overview", href: "/academy" },
      ],
    },
    { label: "Training", href: "/training" },
    { label: "Projects", href: "/projects" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
