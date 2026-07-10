export const SITE = {
  name: "THE FILINGS",
  tagline: "Smart Compliance. Simple Filing.",
  phone: "+91 90303 55777",
  phoneHref: "tel:+919030355777",
  whatsapp: "919030355777",
  email: "info@thefilings.in",
  address: {
    line1: "8-2-335/1/A, Second Floor, Nalini Nilayam,",
    line2: "Beside Dreams Apartment, Road No. 3, Banjara Hills,",
    line3: "Hyderabad, Telangana - 500034",
    full: "8-2-335/1/A, Second Floor, Nalini Nilayam, Beside Dreams Apartment, Road No.3, Banjara Hills, Hyderabad - 500034",
  },
  mapsLink: "https://maps.app.goo.gl/uJVfTbZf8emJPGVM9?g_st=awb",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=8-2-335/1/A,+Nalini+Nilayam,+Road+No.3,+Banjara+Hills,+Hyderabad,+Telangana+500034&output=embed",
  hours: {
    weekday: "Monday to Sunday: 9:00 AM - 9:00 PM",
    weekend: "Sunday: Closed (Available for urgent matters)",
  },
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Upload Documents", href: "/upload-documents" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
];

export type Service = {
  slug: string;
  icon: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "income-tax-returns",
    icon: "file-text",
    title: "Income Tax Returns",
    shortDescription: "File your ITR accurately and on time with expert assistance.",
    longDescription:
      "End-to-end income tax return filing for salaried individuals, professionals, businesses and NRIs, with careful review to maximise deductions and stay fully compliant.",
    highlights: [
      "ITR-1 to ITR-7 filing for all categories",
      "Tax planning & deduction optimisation",
      "Advance tax & refund assistance",
      "Notice & assessment support",
    ],
  },
  {
    slug: "gst-registration",
    icon: "receipt",
    title: "GST Registration",
    shortDescription: "Complete GST registration for your business, hassle-free.",
    longDescription:
      "We handle your entire GST registration process end-to-end - documentation, application filing and follow-up - so your business is compliant from day one.",
    highlights: [
      "New GST registration & amendments",
      "GST for proprietors, partnerships & companies",
      "Document preparation & verification",
      "Application tracking till approval",
    ],
  },
  {
    slug: "gst-return-filing",
    icon: "percent",
    title: "GST Return Filing",
    shortDescription: "Monthly, quarterly & annual GST return filing done right.",
    longDescription:
      "We ensure accurate and timely GST return filing so you stay compliant and avoid penalties, with expert review before every filing.",
    highlights: [
      "GSTR-1, GSTR-3B, GSTR-9 & more",
      "Input tax credit reconciliation",
      "Late fee & mismatch check",
      "Expert review before filing",
    ],
  },
  {
    slug: "msme-registration",
    icon: "badge-check",
    title: "MSME Registration",
    shortDescription: "Udyam registration and MSME compliance support.",
    longDescription:
      "Get your business registered under Udyam/MSME to unlock government benefits, subsidies and priority lending, with complete documentation support.",
    highlights: [
      "Udyam registration certificate",
      "MSME benefits & scheme guidance",
      "Bank & loan documentation support",
      "Annual compliance reminders",
    ],
  },
  {
    slug: "roc-filings",
    icon: "archive",
    title: "ROC Filings",
    shortDescription: "Annual filings, DIR forms and MCA compliance made simple.",
    longDescription:
      "Stay compliant with the Ministry of Corporate Affairs through timely annual returns, director filings and event-based ROC compliance.",
    highlights: [
      "Annual return & financial statement filing",
      "DIR-3 KYC & director compliance",
      "Event-based ROC filings",
      "MCA compliance calendar tracking",
    ],
  },
  {
    slug: "tds-returns",
    icon: "file-check-2",
    title: "TDS Returns",
    shortDescription: "Quarterly TDS return filing and corrections with accuracy.",
    longDescription:
      "Accurate quarterly TDS return preparation and filing, including correction statements and Form 16/16A generation for your deductees.",
    highlights: [
      "Form 24Q, 26Q & 27Q filing",
      "TDS correction statements",
      "Form 16 / 16A generation",
      "Late filing fee reconciliation",
    ],
  },
  {
    slug: "company-registration",
    icon: "building-2",
    title: "Company Registration",
    shortDescription: "Private Limited, LLP, OPC and Partnership registrations.",
    longDescription:
      "From name reservation to incorporation certificate, we manage your entire company registration process for a smooth business launch.",
    highlights: [
      "Private Limited & OPC incorporation",
      "LLP & Partnership registration",
      "PAN, TAN & bank account assistance",
      "Post-incorporation compliance guidance",
    ],
  },
  {
    slug: "accounting-bookkeeping",
    icon: "calculator",
    title: "Accounting & Bookkeeping",
    shortDescription: "Professional bookkeeping and financial reporting you can trust.",
    longDescription:
      "Reliable monthly bookkeeping, financial statements and MIS reporting so you always have a clear picture of your business finances.",
    highlights: [
      "Monthly bookkeeping & reconciliation",
      "Financial statement preparation",
      "Payroll & vendor management support",
      "MIS & management reporting",
    ],
  },
];

export const WHY_CHOOSE_US = [
  { icon: "shield-check", title: "Expert Professionals", description: "Experienced team of professionals with deep domain knowledge." },
  { icon: "lock", title: "Secure & Confidential", description: "Your data is 100% safe with us. We ensure complete confidentiality." },
  { icon: "zap", title: "Fast Turnaround", description: "Timely service and quick response for all your needs." },
  { icon: "indian-rupee", title: "Transparent Pricing", description: "Clear, upfront pricing with no hidden charges." },
  { icon: "headset", title: "Dedicated Support", description: "We are always here to assist you at every step." },
  { icon: "globe", title: "100% Online", description: "Seamless online experience, anytime from anywhere." },
];

export const PROCESS_STEPS_HOME = [
  { step: "01", icon: "file-text", title: "Choose Service", description: "Select the service you need." },
  { step: "02", icon: "upload-cloud", title: "Upload Documents", description: "Upload your documents securely." },
  { step: "03", icon: "headset", title: "Contact Expert", description: "Our expert will connect with you." },
  { step: "04", icon: "clipboard-check", title: "Verification", description: "We verify your documents carefully." },
  { step: "05", icon: "badge-check", title: "Filing Completed", description: "Your compliance is done successfully." },
];

export const PROCESS_STEPS_UPLOAD = [
  { step: "01", icon: "upload-cloud", title: "Upload Documents", description: "Upload your documents securely using the form above." },
  { step: "02", icon: "search-check", title: "Verification", description: "Our team verifies your documents for accuracy and completeness." },
  { step: "03", icon: "star", title: "Expert Review", description: "Experts review and process your documents as per compliance rules." },
  { step: "04", icon: "clipboard-check", title: "Filing Complete", description: "We complete the filing and keep you updated at every step." },
];

export const TESTIMONIALS = [
  { name: "Rahul Sharma", location: "Hyderabad", rating: 5, quote: "Excellent service! My ITR was filed in just 1 day." },
  { name: "Priya Verma", location: "Bangalore", rating: 5, quote: "Very professional team and quick response." },
  { name: "Ankit Patel", location: "Ahmedabad", rating: 5, quote: "Highly recommended for GST filing and compliance." },
  { name: "Sneha Reddy", location: "Hyderabad", rating: 5, quote: "Smooth MSME registration process from start to finish." },
  { name: "Vikram Singh", location: "Chennai", rating: 5, quote: "Transparent pricing and genuinely helpful experts." },
];

export const STATS_SERVICES = [
  { icon: "users", value: "500+", label: "Happy Clients" },
  { icon: "clipboard-list", value: "10,000+", label: "Returns Filed" },
  { icon: "award", value: "8+", label: "Years of Excellence" },
  { icon: "headset", value: "99%", label: "Client Satisfaction" },
];

export const STATS_ABOUT = [
  { icon: "users", value: "500+", label: "Happy Clients" },
  { icon: "file-text", value: "2000+", label: "Returns Filed" },
  { icon: "award", value: "10+", label: "Years of Experience" },
  { icon: "headset", value: "100%", label: "Client Satisfaction" },
];

export const FAQS = [
  { question: "What documents are required for GST registration?", answer: "You'll typically need PAN card, Aadhaar card, proof of business address, bank account details and passport-size photographs. Our team will share an exact checklist based on your business type." },
  { question: "How long does GST registration take?", answer: "GST registration usually takes 3-7 working days once all documents are submitted correctly, subject to government processing timelines." },
  { question: "What is the due date for GST return filing?", answer: "Due dates vary by return type - GSTR-3B is generally due on the 20th of the following month, while GSTR-1 is due on the 11th. We'll keep you informed of every deadline." },
  { question: "Can I file GST returns without a CA?", answer: "Yes, our team of tax experts handles the entire filing process for you, so you don't need a personal CA - we take care of accuracy and compliance." },
  { question: "What happens if I miss the GST filing due date?", answer: "Missing due dates attracts late fees and interest. Contact us immediately - we can help file pending returns and minimise further penalties." },
  { question: "Do you provide support for GST notices?", answer: "Yes, we assist with drafting replies, reconciling records and representing your case for GST notices and assessments." },
];

export const ACCEPTED_DOCUMENTS = [
  { icon: "id-card", title: "PAN Card", description: "Clear copy of PAN Card" },
  { icon: "fingerprint", title: "Aadhaar Card", description: "Copy of Aadhaar Card" },
  { icon: "file-text", title: "Form 16 / 16A", description: "Income Tax Form 16 / 16A" },
  { icon: "receipt", title: "GST Documents", description: "GSTIN, Returns, Invoices, etc." },
  { icon: "landmark", title: "Bank Statements", description: "Latest 6 months bank statements" },
  { icon: "file-bar-chart", title: "Financial Statements", description: "P&L, Balance Sheet, etc." },
  { icon: "folder-plus", title: "Other Documents", description: "Any other relevant documents" },
];

export const MISSION_VISION_VALUES = [
  {
    icon: "target",
    title: "Our Mission",
    description:
      "To deliver end-to-end compliance solutions with accuracy, integrity and timely service, enabling individuals and businesses to stay compliant and grow confidently.",
  },
  {
    icon: "eye",
    title: "Our Vision",
    description:
      "To be the most trusted compliance partner for businesses and individuals by combining expertise, technology and a client-centric approach.",
  },
  {
    icon: "gem",
    title: "Our Values",
    list: [
      "Integrity & Transparency",
      "Accuracy & Excellence",
      "Confidentiality & Trust",
      "Commitment & Accountability",
    ],
  },
];

export const WHY_CONTACT = [
  { icon: "message-circle", title: "Quick Response", description: "We reply within minutes." },
  { icon: "user-check", title: "Expert Consultation", description: "Get advice from compliance experts." },
  { icon: "lock", title: "Secure Communication", description: "Your data is always safe with us." },
  { icon: "headset", title: "Dedicated Support", description: "One-to-one support whenever you need." },
  { icon: "file-check", title: "Transparent Process", description: "Clear, honest and upfront process." },
  { icon: "award", title: "Trusted Professionals", description: "Experienced experts you can rely on." },
];
