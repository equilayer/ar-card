/**
 * EQUILAYER TECHNOLOGIES — WebAR Visiting Card Configuration
 * ----------------------------------------------------------
 * Edit values below anytime. Changes apply immediately after pushing to GitHub Pages.
 */
window.EQUILAYER_CONFIG = {
  companyName: "Equilayer Technologies",
  shortName: "EQUILAYER",
  tagline: "IT Consulting & Services",
  subTagline: "Salesforce · Full-Stack · Web Engineering",
  location: "Surat, Gujarat, India",

  // Official Links
  email: "contact@equilayer.com",
  websiteUrl: "https://www.equilayer.com",
  linkedinUrl: "https://www.linkedin.com/company/equilayer-technologies/",

  // Optional: Add your phone / WhatsApp number in international format (no spaces or +)
  // Example: "919876543210". When empty, Call button opens contact email instead.
  phoneNumber: "",
  whatsappNumber: "",
  whatsappPrefill: "Hi Equilayer team, I scanned your AR visiting card and would like to connect.",

  // Optional: Replace with your Calendly / Cal.com link anytime
  bookingUrl: "https://equilayer.com/contact/",

  // Brand Palette (from official Equilayer Logo Usage Guide)
  colors: {
    navy: "#002C54",
    red: "#C5001A",
    cream: "#FDF6F6"
  },

  // Orbiting Tech Stack Glass Badges (replace all dots around the 3D logo)
  // Icons: "cloud" | "code" | "nodes" | "cube" | "smartphone" | "layers" | "globe" | "link" | "wrench" | "shield" | "bolt" | "star"
  techOrbit: [
    { label: "Salesforce", icon: "cloud",      desc: "CRM implementation, customization, Industry Clouds & ongoing support." },
    { label: "Web Dev",    icon: "code",       desc: "Modern, responsive full-stack web applications engineered to scale." },
    { label: "ServiceNow", icon: "nodes",      desc: "Workflow automation, ITSM orchestration & enterprise service portals." },
    { label: "SAP",        icon: "cube",       desc: "Enterprise ERP alignment, integration flows & data connectivity." },
    { label: "App Dev",    icon: "smartphone", desc: "Cross-platform mobile apps designed for performance and clean UX." }
  ],

  // Bottom Horizontal "Train" Carousel Buttons (add/remove freely!)
  dockItems: [
    { label: "Email",    icon: "mail",     action: "email" },
    { label: "Call",     icon: "phone",    action: "call" },
    { label: "Book",     icon: "calendar", action: "book", defaultCenter: true },
    { label: "LinkedIn", icon: "linkedin", action: "linkedin" },
    { label: "Services", icon: "layers",   action: "services" }
  ],

  // Services sourced from www.equilayer.com
  services: [
    {
      title: "Salesforce Implementation",
      desc: "Seamless CRM deployment tailored to your workflows, best practices, and team adoption from day one."
    },
    {
      title: "Salesforce Customization",
      desc: "Custom objects, fields, layouts, automation, and tailored platform experiences aligned to business goals."
    },
    {
      title: "Salesforce Integration",
      desc: "Connected data flows across marketing tools, ERPs, financial software, and custom APIs with zero silos."
    },
    {
      title: "Industrial Clouds & Training",
      desc: "Industry-specific cloud configurations paired with hands-on CRM workshops and user enablement."
    },
    {
      title: "Ongoing Support Services",
      desc: "Proactive troubleshooting, regular org health checks, system updates, and continuous improvements."
    },
    {
      title: "Full-Stack & Web Development",
      desc: "Modern full-stack web applications and responsive digital experiences built to scale."
    }
  ]
};
