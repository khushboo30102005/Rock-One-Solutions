/**
 * Website case studies rendered by app/case-studies/[slug]/page.tsx.
 *
 * Every entry carries the four sections each case study must have:
 * project details, challenges, solutions and results.
 *
 * Results are deliberately qualitative. Stats only count things visible on the
 * shipped site. Swap in commercial results (enquiries, calls, rankings) once
 * the client shares real figures, and never estimate them.
 */

export type CaseStudyPoint = { title: string; body: string };

export type WebsiteCaseStudy = {
  slug: string;
  client: string;
  /** Short name used in breadcrumbs and index cards. */
  title: string;
  /** The H1. */
  headline: string;
  metaTitle: string;
  metaDescription: string;
  /** One-line summary for the case study index. */
  summary: string;
  /** Problem / Intervention / Result shown on the index card. */
  cardFacts: { problem: string; intervention: string; result: string };
  details: { label: string; value: string }[];
  liveUrl?: string;
  hero: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** "screenshot" renders in a browser frame; "brand" centres a logo on a light panel. */
    mode: "screenshot" | "brand";
    chromeLabel: string;
    caption: string;
  };
  /** Project details: first paragraph is the lede. */
  overview: string[];
  challenges: CaseStudyPoint[];
  solutions: CaseStudyPoint[];
  journeyLabel: string;
  journey: string[];
  stats?: { value: string; label: string; note: string }[];
  results: string[];
  quote?: { text: string; cite: string };
  cta: { title: string; body: string };
};

export const websiteCaseStudies: WebsiteCaseStudy[] = [
  {
    slug: "ssp-group",
    client: "S&S Properties (SSP Group)",
    title: "Real Estate Website",
    headline: "S&S Properties Real Estate Website",
    metaTitle: "Real Estate Website Case Study – S&S Properties | Rock One Solutions",
    metaDescription:
      "How Rock One Solutions built a real estate website for S&S Properties (SSP Group), a Bangalore developer, with filterable projects, trust signals and site visit booking.",
    summary:
      "A real estate website that brings a Bangalore developer's villas, apartments and plots into one browsable portfolio, with a clear path to a site visit.",
    cardFacts: {
      problem: "Thirteen projects across three property types, with no easy way for buyers to compare them.",
      intervention: "A filterable project portfolio, visible proof of track record, and a dedicated site visit form.",
      result: "Buyers move from browsing a project to booking a visit without leaving the page."
    },
    details: [
      { label: "Client", value: "S&S Properties (SSP Group)" },
      { label: "Industry", value: "Real estate development" },
      { label: "Location", value: "Bangalore, India" },
      { label: "Deliverables", value: "Website development, real estate UX, project listings, lead capture" }
    ],
    liveUrl: "https://sspgroup.org.in/",
    hero: {
      src: "/work/client-sites/ss-properties-real-estate.png",
      alt: "S&S Properties real estate website homepage with the headline 'Claim Your Dream Home Now' and a modern villa",
      width: 1600,
      height: 1000,
      mode: "screenshot",
      chromeLabel: "sspgroup.org.in",
      caption: "The S&S Properties homepage, with the project portfolio and enquiry routes one click away."
    },
    overview: [
      "S&S Properties, part of SSP Group, is a Bangalore real estate developer founded in 2012. It builds villas, apartments and plotted developments across North and East Bangalore.",
      "Its portfolio covers more than a dozen projects at different stages: ongoing, upcoming and completed. Buyers needed a simple way to see what was available, where it was, and how to take the next step.",
      "We built a website that presents the company, its full project portfolio and direct enquiry routes, so a buyer can go from first visit to a booked site visit."
    ],
    challenges: [
      {
        title: "A large, mixed portfolio",
        body: "Thirteen projects spread across villas, apartments and plots, in localities from Jakkur and Sadahalli to KR Puram and Whitefield. Presented as one long list, buyers could not find what fit their budget and location."
      },
      {
        title: "Trust before the site visit",
        body: "Property is a high-value decision. Buyers want to see a developer's track record, past projects and other homeowners' experiences before they share their phone number."
      },
      {
        title: "The real conversion is a site visit",
        body: "A generic contact form did not tell the sales team when a buyer wanted to visit or how they preferred to be contacted, so every enquiry started with back-and-forth."
      },
      {
        title: "Enquiries for different teams",
        body: "General questions, purchase enquiries and job applications all needed to reach different people instead of one shared inbox."
      }
    ],
    solutions: [
      {
        title: "A filterable project portfolio",
        body: "Every project sits on one Projects page that filters by status (ongoing, upcoming, completed) and by type (apartment, villa, plots). Each project has its own page with location and amenities."
      },
      {
        title: "Proof on the page",
        body: "An About page tells the company story and timeline since 2012. Homeowner testimonials, headline figures and amenities such as clubhouses, pools, gated access and CCTV sit next to the projects buyers are considering."
      },
      {
        title: "A form built for site visits",
        body: "The 'Visit Your Future Home' form asks for a preferred visit date and records consent to follow up by email, SMS, WhatsApp or phone, so sales can call back with a slot ready."
      },
      {
        title: "Separate routes for each team",
        body: "Contact, purchase and HR lines are tap-to-call links, and a Careers section handles hiring separately. A blog gives the team a place to publish updates and buyer guides."
      }
    ],
    journeyLabel: "Buyer journey",
    journey: ["Discover", "Filter projects", "Open a project", "Review amenities", "Book a site visit", "Sales follow-up"],
    stats: [
      { value: "13", label: "projects listed", note: "Villas, apartments and plots across North and East Bangalore" },
      { value: "3", label: "property types", note: "Each one is a filter on the Projects page" },
      { value: "6", label: "portfolio filters", note: "Ongoing, upcoming, completed, apartment, villa, plots" },
      { value: "3", label: "enquiry forms", note: "Registration, get in touch, and site visit booking" }
    ],
    results: [
      "Buyers see the full portfolio in one place and narrow it by project status or property type.",
      "Every project page leads to an enquiry or a site visit request.",
      "Site visit requests arrive with a preferred date and contact consent, ready for the sales team.",
      "Company history, testimonials and track record sit next to the projects buyers are evaluating.",
      "Purchase, general and careers enquiries reach separate teams.",
      "A blog section lets the company publish updates without a redesign."
    ],
    cta: {
      title: "Selling property online?",
      body: "We build real estate websites that present every project clearly and turn interested buyers into booked site visits."
    }
  },
  {
    slug: "drivex-auto-parts",
    client: "DriveX Auto Parts",
    title: "Automotive Commerce Website",
    headline: "DriveX Auto Parts Website",
    metaTitle: "Used Engines & Transmissions Website Case Study – DriveX | Rock One Solutions",
    metaDescription:
      "How Rock One Solutions built a conversion-focused website for DriveX Auto Parts that sells used engines and transmissions across the USA, with trust signals and fast part requests.",
    summary:
      "A conversion-focused website for used engines and transmissions, combining product discovery, trust signals and direct part enquiries.",
    cardFacts: {
      problem: "Buyers of used engines need reassurance about quality, and they arrive knowing their vehicle, not a catalogue.",
      intervention: "Guarantees above the fold, navigation by part type and brand, and calling or requesting a part from every page.",
      result: "A buyer can check the guarantees and request the right part within one visit."
    },
    details: [
      { label: "Client", value: "DriveX Auto Parts" },
      { label: "Industry", value: "Used engines and transmissions" },
      { label: "Market", value: "United States" },
      { label: "Deliverables", value: "Website development, product discovery, lead generation" }
    ],
    liveUrl: "https://drivexautoparts.com/",
    hero: {
      src: "/work/client-sites/drivex-auto-parts.png",
      alt: "DriveX Auto Parts website homepage selling premium used engines and transmissions with warranty and fast USA shipping badges",
      width: 1600,
      height: 1000,
      mode: "screenshot",
      chromeLabel: "drivexautoparts.com",
      caption: "The DriveX homepage: guarantees, part finder and call button all above the fold."
    },
    overview: [
      "DriveX Auto Parts sells premium used engines and transmissions to customers across the United States, including parts for commercial vehicles.",
      "A used engine is an expensive, urgent purchase. Usually the vehicle is off the road. Buyers want to know the part is genuine and tested, that it is covered by a warranty, and that it will ship quickly.",
      "We built a website that answers those questions straight away, then gets the buyer to the right part or onto a call with the team."
    ],
    challenges: [
      {
        title: "Used parts are a trust decision",
        body: "Buyers worry about condition, authenticity and what happens if a part fails. Without visible guarantees, they leave to compare elsewhere."
      },
      {
        title: "Buyers think in vehicles, not catalogues",
        body: "Customers know their make, model and whether they need an engine or a transmission. They need a short route from that to the right part."
      },
      {
        title: "Many sales start with a phone call",
        body: "With a vehicle waiting on a repair, many buyers want to talk to someone right away. Making them hunt for a number costs the sale."
      },
      {
        title: "Retail and commercial buyers",
        body: "Everyday drivers and commercial vehicle operators shop differently, and both needed a clear way in."
      }
    ],
    solutions: [
      {
        title: "Guarantees above the fold",
        body: "Free shipping, a 3-month warranty, 100% genuine parts and 'tested and inspected' appear in the top bar and as hero badges, before the visitor scrolls."
      },
      {
        title: "Navigation by part, brand and vehicle class",
        body: "The main menu splits into Engines, Transmissions, Brands and Commercial Vehicles. A 'Find Your Parts' button and a dedicated Part Request page handle buyers who know exactly what they need."
      },
      {
        title: "Call-first design",
        body: "The phone number sits in the header, 'Call Now' is a primary hero button, and a floating call tab stays on screen on every page, on desktop and mobile."
      },
      {
        title: "A brand that looks established",
        body: "A navy and red palette, a shield mark with the US flag, and clean product photography of engines and transmissions show that this is a serious, US-focused supplier."
      }
    ],
    journeyLabel: "Buyer journey",
    journey: ["Land on the site", "See the guarantees", "Find the part", "Request or call", "Sales follow-up", "Ships across the USA"],
    stats: [
      { value: "4", label: "guarantees up front", note: "Free shipping, 3-month warranty, genuine parts, tested and inspected" },
      { value: "4", label: "catalogue routes", note: "Engines, transmissions, brands, commercial vehicles" },
      { value: "2", label: "ways to start", note: "A part request form, or a call from any page" },
      { value: "1", label: "tap to call", note: "A floating call button on every page" }
    ],
    results: [
      "Visitors see the warranty, shipping and quality guarantees before they scroll.",
      "A buyer reaches the right section by part type, brand or vehicle class from the main menu.",
      "Buyers who know what they need go straight to a part request.",
      "Calling the team takes one tap on every page, on desktop or mobile.",
      "The site presents DriveX as an established, nationwide supplier."
    ],
    cta: {
      title: "Selling parts that need a phone call to close?",
      body: "We build automotive websites that earn trust quickly and get buyers to a part request or a call."
    }
  },
  {
    slug: "mee-car-rental",
    client: "Mee Car Rental",
    title: "Car Rental Website",
    headline: "Mee Car Rental Website",
    metaTitle: "Car Rental Website Case Study – Mee Car Rental | Rock One Solutions",
    metaDescription:
      "How Rock One Solutions built a fast, mobile-first car rental website for Mee Car Rental with clear service pages and a simple enquiry form customers actually use.",
    summary:
      "A cleaner booking and enquiry experience that presents rental services clearly and helps customers move quickly from browsing to contact.",
    cardFacts: {
      problem: "Rental customers decide on their phones and give up on slow pages or long forms.",
      intervention: "A mobile-first site with clear service pages and a short enquiry form.",
      result: "A fast, easy site on mobile, with a form customers actually use."
    },
    details: [
      { label: "Client", value: "Mee Car Rental" },
      { label: "Industry", value: "Car rental" },
      { label: "Project type", value: "Car rental website" },
      { label: "Deliverables", value: "Website development, mobile-first booking UX, enquiry flow" }
    ],
    hero: {
      src: "/client-logos/mee-car-rentals.png",
      alt: "Mee Car Rental logo – car rental website built by Rock One Solutions",
      width: 1024,
      height: 354,
      mode: "brand",
      chromeLabel: "Mee Car Rental",
      caption: "Mee Car Rental: a mobile-first website for rental enquiries."
    },
    overview: [
      "Mee Car Rental is a car rental business whose customers mostly find it, and decide, on a phone.",
      "The brief was clear: the site had to be quick and easy on mobile, explain the rental services plainly, and make it easy to get in touch.",
      "We built a lightweight, mobile-first website with clear service pages and a short enquiry form."
    ],
    challenges: [
      {
        title: "Customers decide on mobile",
        body: "Most rental customers compare options on their phones. A site that is slow or awkward on a small screen loses them to the next result."
      },
      {
        title: "Services had to be clear at a glance",
        body: "Customers need to understand what is available and how renting works before they get in touch. Dense pages slow that down."
      },
      {
        title: "The enquiry has to be easy",
        body: "A long or confusing form is where rental enquiries are lost. Sending one had to take only a few taps."
      }
    ],
    solutions: [
      {
        title: "Mobile-first layout",
        body: "Pages were designed for small screens first, with large tap targets and content that reads top to bottom without zooming."
      },
      {
        title: "Clear, simple pages",
        body: "Each page explains one thing in plain language, so customers can see the rental options and how to book without reading everything."
      },
      {
        title: "Built to load fast",
        body: "Lightweight pages and optimised images keep load times short, even on mobile data."
      },
      {
        title: "A short enquiry form",
        body: "The form asks only what the team needs to respond, and it sits right where a customer finishes browsing."
      }
    ],
    journeyLabel: "Customer journey",
    journey: ["Find the site", "Browse rental options", "Choose a service", "Send an enquiry", "Team confirms"],
    results: [
      "The site is quick and easy to use on mobile, which was the client's main requirement.",
      "Rental services are presented on clear, simple pages.",
      "Pages load fast, including on mobile connections.",
      "Customers use the enquiry form, so leads reach the team directly."
    ],
    quote: {
      text: "Our Mee Car Rentals site needed to be quick and easy on mobile. Rock One Solutions delivered that. Clear pages, fast load, and a form customers actually use. Happy with the work.",
      cite: "Mee Car Rentals, Google review"
    },
    cta: {
      title: "Need a rental or booking site that works on mobile?",
      body: "We build fast, mobile-first websites with enquiry flows customers actually finish."
    }
  }
];

export function getWebsiteCaseStudy(slug: string) {
  return websiteCaseStudies.find((study) => study.slug === slug);
}
