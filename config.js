/**
 * EQUILAYER TECHNOLOGIES — WebAR Visiting Card Configuration
 * ----------------------------------------------------------
 * Edit values below anytime. Changes apply immediately after pushing to GitHub Pages.
 */
window.EQUILAYER_CONFIG = {
  companyName: "Equilayer Technologies",
  shortName: "EQUILAYER",
  tagline: "IT Consulting & Cloud Solutions",
  subTagline: "Salesforce · Full-Stack · Web Engineering",
  location: "Surat, Gujarat, India",

  // Official Links
  email: "contact@equilayer.com",
  websiteUrl: "https://www.equilayer.com",
  linkedinUrl: "https://www.linkedin.com/company/equilayer-technologies/",

  // Optional: Add your phone / WhatsApp number in international format (no spaces or +)
  // Example: "919876543210". When empty, button opens contact email/page instead.
  phoneNumber: "",
  whatsappNumber: "",
  whatsappPrefill: "Hi Equilayer team, I scanned your AR visiting card and would like to connect.",

  // Optional: Replace with your Calendly / Cal.com link anytime
  bookingUrl: "https://equilayer.com/contact/",

  // Tracking mode: "hybrid" (recommended), "image" (strictly card-locked), or "free" (camera overlay only)
  trackingMode: "hybrid",
  mindTargetPath: "./targets.mind",

  // Brand Palette (from official Equilayer Logo Usage Guide)
  colors: {
    navy: "#002C54",
    red: "#C5001A",
    cream: "#FDF6F6"
  },

  // ------------------------------------------------------------------
  // OPTION G — Double Interlocking Ribbons (MAX 10 buttons per ribbon!)
  // Font size, icon size, and segment spacing auto-adjust automatically.
  //
  // Available built-in monochrome vector icons (no emojis):
  //   "phone" | "whatsapp" | "calendar" | "linkedin" | "layers" | "mail"
  //   "globe" | "cloud" | "link" | "code" | "wrench" | "bolt"
  //   "shield" | "users" | "chart" | "star"
  //
  // action values:
  //   "call"     -> WhatsApp if set, else tel: if set, else mailto:
  //   "book"     -> bookingUrl
  //   "linkedin" -> linkedinUrl
  //   "website"  -> websiteUrl
  //   "email"    -> mailto:email
  //   "services" -> Opens Services Quick Highlights drawer
  //   Or any full https://... URL or "toast:Short description text"
  // ------------------------------------------------------------------
  ribbons: {
    action: [
      { label: "Call", icon: "phone", action: "call" },
      { label: "Book", icon: "calendar", action: "book" },
      { label: "LinkedIn", icon: "linkedin", action: "linkedin" },
      { label: "Services", icon: "layers", action: "services" }
    ],
    tech: [
      { label: "Salesforce", icon: "cloud", action: "toast:End-to-end Salesforce CRM implementation, customization, and Industry Clouds." },
      { label: "APIs", icon: "link", action: "toast:Clean, secure integrations connecting Salesforce with ERPs, finance, and marketing tools." },
      { label: "Full-Stack", icon: "code", action: "toast:Scalable full-stack web applications and responsive digital experiences." },
      { label: "Support", icon: "wrench", action: "toast:Proactive org health checks, troubleshooting, and continuous enhancements." }
    ]
  },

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
