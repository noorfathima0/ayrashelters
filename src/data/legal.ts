
import { contactDetails } from "@/data/contact";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
}

export interface LegalDocument {
  reference: string;
  title: string;
  accent: string;
  description: string;
  sections: LegalSection[];
}

export const privacyPolicy: LegalDocument = {
  reference: "01",

  title: "Privacy",

  accent: "Policy.",

  description:
    "Your information. Your trust. Understand how information is handled when you interact with Ayra Shelters through this website.",

  sections: [
    {
      id: "introduction",
      title: "Introduction",
      paragraphs: [
        "This Privacy Policy describes how Ayra Shelters handles personal information in connection with its website, services and customer enquiries.",
        "We recognize the importance of protecting personal information and aim to handle it responsibly and transparently.",
      ],
    },

    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "You may voluntarily provide information when you contact us, request information about a service, or initiate a property-related enquiry.",
      ],
      points: [
        "Your name and contact number.",
        "Your email address, where provided.",
        "Property or project-related requirements.",
        "Preferred locations, budgets and timelines.",
        "Site visit or office visit preferences.",
        "Additional information you choose to share.",
      ],
    },

    {
      id: "website-enquiries",
      title: "Website Enquiries",
      paragraphs: [
        "The website provides interactive enquiry forms that help you prepare a structured message based on your requirements.",
        "Information entered into these forms is processed within your browser. The website enquiry forms do not directly submit your information to an Ayra Shelters website database.",
        "When you choose to continue to WhatsApp, the information included in your enquiry is transferred to WhatsApp as part of a prefilled message. You can review and choose whether to send that message.",
      ],
    },

    {
      id: "use-of-information",
      title: "How Information May Be Used",
      paragraphs: [
        "Information voluntarily shared with Ayra Shelters may be used for purposes connected with your enquiry and our services.",
      ],
      points: [
        "Responding to your questions and enquiries.",
        "Understanding your property requirements.",
        "Providing relevant service or project information.",
        "Coordinating consultations and visit requests.",
        "Communicating about requested services.",
        "Meeting applicable legal and regulatory obligations.",
      ],
    },

    {
      id: "third-party-services",
      title: "Third-Party Services",
      paragraphs: [
        "Our website may provide links to third-party platforms, including WhatsApp, Google Maps and social media websites.",
        "When you interact with these platforms, their own privacy policies and terms may apply.",
        "Ayra Shelters does not control the independent data handling practices of these external platforms.",
      ],
    },

    {
      id: "cookies-and-analytics",
      title: "Cookies and Analytics",
      paragraphs: [
        "The website and its hosting infrastructure may use technologies necessary for website operation, security and performance.",
        "If analytics or additional tracking technologies are introduced, this policy will be updated to describe their use and any applicable consent choices.",
      ],
    },

    {
      id: "information-sharing",
      title: "Information Sharing",
      paragraphs: [
        "Information shared with Ayra Shelters may be disclosed where reasonably necessary to respond to your enquiry, coordinate requested services or comply with applicable legal obligations.",
        "Where relevant, information may be shared with service providers or professional partners involved in fulfilling your requirements, subject to applicable privacy obligations.",
      ],
    },

    {
      id: "data-retention",
      title: "Data Retention and Security",
      paragraphs: [
        "Information received through direct communications may be retained for as long as reasonably necessary to respond to enquiries, provide services, maintain relevant business records or comply with legal requirements.",
        "Appropriate safeguards should be maintained to protect personal information. However, no electronic communication or storage method can guarantee absolute security.",
      ],
    },

    {
      id: "your-rights",
      title: "Your Privacy Rights",
      paragraphs: [
        "Subject to applicable law, you may have rights concerning the personal information you have shared with Ayra Shelters.",
      ],
      points: [
        "Request access to your personal information.",
        "Request correction of inaccurate information.",
        "Request deletion where applicable.",
        "Withdraw consent where processing relies on consent.",
        "Raise concerns regarding the handling of your information.",
      ],
    },

    {
      id: "policy-updates",
      title: "Changes to This Policy",
      paragraphs: [
        "This Privacy Policy may be updated to reflect changes in website functionality, business practices or applicable legal requirements.",
        "The revised version will be made available on this page.",
      ],
    },

    {
      id: "contact",
      title: "Contact Us",
      paragraphs: [
        "For questions regarding this Privacy Policy or the handling of your personal information, please contact Ayra Shelters.",
        `Email: ${contactDetails.email.display}`,
        `Phone: ${contactDetails.phone.display}`,
      ],
    },
  ],
};

export const termsAndConditions: LegalDocument = {
  reference: "02",

  title: "Terms &",

  accent: "Conditions.",

  description:
    "Clarity in every interaction. Understand the terms governing your use of the Ayra Shelters website.",

  sections: [
    {
      id: "introduction",
      title: "Introduction",
      paragraphs: [
        "These Terms and Conditions describe the terms governing access to and use of the Ayra Shelters website.",
        "By using this website, you agree to use it in accordance with these terms and applicable laws.",
      ],
    },

    {
      id: "website-purpose",
      title: "Purpose of the Website",
      paragraphs: [
        "The website is intended to provide general information about Ayra Shelters, its services, projects and property-related opportunities.",
        "Information presented on this website is for informational purposes and does not, by itself, constitute a binding offer, agreement or commitment.",
      ],
    },

    {
      id: "property-information",
      title: "Property and Project Information",
      paragraphs: [
        "Project descriptions, property details, photographs, illustrations, plans, specifications and other information may be subject to revision.",
        "Visitors should independently verify relevant property details, approvals, registration information, availability and specifications before making any decision.",
        "Where images or illustrations are conceptual or representational, they should not be interpreted as a guarantee of the final development.",
      ],
    },

    {
      id: "pricing-and-availability",
      title: "Pricing and Availability",
      paragraphs: [
        "Property prices, service charges, project availability and commercial terms may change.",
        "Any quotation, estimate or commercial arrangement must be confirmed directly with Ayra Shelters and documented separately where applicable.",
        "Submitting an enquiry does not reserve a property or establish a binding commercial agreement.",
      ],
    },

    {
      id: "service-enquiries",
      title: "Service Enquiries",
      paragraphs: [
        "The website allows visitors to explore services and initiate enquiries through available communication channels.",
        "Submitting or sending an enquiry does not automatically establish a contractual relationship.",
        "The scope, timeline, pricing and obligations associated with any service will be governed by the relevant separately agreed terms.",
      ],
    },

    {
      id: "appointments-and-visits",
      title: "Appointments and Site Visits",
      paragraphs: [
        "Preferred dates and times submitted through the website represent appointment or visit requests only.",
        "All appointments, consultations and site visits are subject to availability and direct confirmation from the Ayra Shelters team.",
      ],
    },

    {
      id: "investment-information",
      title: "Property Investment Information",
      paragraphs: [
        "Information regarding property investment opportunities is provided for general informational purposes.",
        "Property investments involve risks, and future returns, rental income or capital appreciation cannot be guaranteed.",
        "Visitors should undertake independent due diligence and obtain appropriate professional advice before making investment decisions.",
      ],
    },

    {
      id: "legal-documentation",
      title: "Property Documentation Services",
      paragraphs: [
        "General information regarding property documentation and related assistance is not a substitute for independent legal advice.",
        "Approvals, registrations and documentation outcomes may depend on applicable laws, government authorities and individual property circumstances.",
      ],
    },

    {
      id: "intellectual-property",
      title: "Intellectual Property",
      paragraphs: [
        "Website content, branding, photographs, illustrations and design elements may be protected by intellectual property rights belonging to Ayra Shelters or their respective rights holders.",
        "Content must not be reproduced, distributed or commercially exploited without appropriate authorization, except where permitted by law.",
      ],
    },

    {
      id: "acceptable-use",
      title: "Acceptable Use",
      paragraphs: [
        "Visitors must use this website responsibly and in accordance with applicable laws.",
      ],
      points: [
        "Do not provide deliberately false or misleading information.",
        "Do not attempt unauthorized access to website systems.",
        "Do not introduce malicious software or harmful code.",
        "Do not interfere with normal website operation.",
        "Do not misuse website content or communication channels.",
      ],
    },

    {
      id: "external-links",
      title: "External Platforms and Links",
      paragraphs: [
        "The website may contain links to external platforms, including WhatsApp, Google Maps and social media websites.",
        "External platforms are governed by their respective terms and policies. Ayra Shelters does not control their independent operation or availability.",
      ],
    },

    {
      id: "limitations",
      title: "Website Availability and Limitations",
      paragraphs: [
        "While reasonable efforts may be made to maintain accurate and accessible website information, uninterrupted availability and complete accuracy cannot be guaranteed.",
        "To the extent permitted by applicable law, Ayra Shelters is not responsible for losses arising solely from reliance on general website information without appropriate verification.",
        "Nothing in these terms is intended to exclude rights or obligations that cannot lawfully be excluded.",
      ],
    },

    {
      id: "privacy",
      title: "Privacy",
      paragraphs: [
        "The handling of personal information in connection with website enquiries is described in our Privacy Policy.",
      ],
    },

    {
      id: "applicable-law",
      title: "Applicable Law",
      paragraphs: [
        "Use of this website is subject to applicable laws and regulations.",
        "Any transaction-specific legal obligations, jurisdiction or dispute resolution arrangements should be addressed in the relevant contractual documentation, subject to applicable law.",
      ],
    },

    {
      id: "changes",
      title: "Changes to These Terms",
      paragraphs: [
        "These Terms and Conditions may be updated to reflect changes in website functionality, business operations or legal requirements.",
        "The updated version will be published on this page.",
      ],
    },

    {
      id: "contact",
      title: "Contact Information",
      paragraphs: [
        "For questions regarding these Terms and Conditions, please contact Ayra Shelters.",
        `Email: ${contactDetails.email.display}`,
        `Phone: ${contactDetails.phone.display}`,
      ],
    },
  ],
};
