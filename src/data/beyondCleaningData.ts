export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  iconName:
    | "Home"
    | "Sparkles"
    | "Building2"
    | "KeyRound"
    | "CalendarCheck"
    | "HardHat"
    | "LayoutGrid"
    | "PlusCircle";
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: "Beyond Cleaning Services",
  tagline: "Beyond Clean. Beyond Expectations.",
  location: "Gallipolis, Ohio 45631",
  phoneDisplay: "1 765-432-5179",
  phoneHref: "tel:17654325179",
  email: "beyondcleaningservices123@gmail.com",
  emailHref: "mailto:beyondcleaningservices123@gmail.com",
  rating: "4.9",
  reviewCount: 8,
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Beyond+Cleaning+Services+Gallipolis+OH+45631",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "residential",
    title: "Residential Cleaning",
    description:
      "Routine cleaning for kitchens, bathrooms, bedrooms, living spaces, dusting, vacuuming, and mopping.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
    iconName: "Home",
  },
  {
    id: "deep-cleaning",
    title: "Deep Cleaning",
    description:
      "Detailed top-to-bottom cleaning, including baseboards, blinds, ceiling fans, appliances, and hard-to-reach areas.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
    iconName: "Sparkles",
  },
  {
    id: "commercial",
    title: "Commercial Cleaning",
    description:
      "Professional cleaning for offices, retail spaces, and business environments with flexible scheduling.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    iconName: "Building2",
  },
  {
    id: "move-in-out",
    title: "Move-In / Move-Out Cleaning",
    description:
      "Detailed property cleaning to prepare spaces before moving in or after moving out.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    iconName: "KeyRound",
  },
  {
    id: "airbnb",
    title: "Airbnb & Rental Turnovers",
    description:
      "Reliable cleaning and property resets to help prepare rental spaces for incoming guests.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    iconName: "CalendarCheck",
  },
  {
    id: "post-construction",
    title: "Post-Construction Cleaning",
    description:
      "Cleaning after renovations or construction to remove dust, debris, and leftover residue.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
    iconName: "HardHat",
  },
  {
    id: "organization",
    title: "Organization Services",
    description:
      "Closets, pantries, bedrooms, garages, and offices transformed into functional, organized spaces.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
    iconName: "LayoutGrid",
  },
  {
    id: "add-ons",
    title: "Custom Add-On Services",
    description:
      "Interior windows, refrigerators, ovens, laundry, dishes, and other personalized cleaning options.",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80",
    iconName: "PlusCircle",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Kitchen Cleaning Transformations",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g2",
    title: "Bathroom Refreshes",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g3",
    title: "Organized Closets & Pantries",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g4",
    title: "Clean Living Spaces",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g5",
    title: "Commercial Cleaning Environments",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g6",
    title: "Post-Construction Cleanup",
    category: "Representative Placeholder",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Get in Touch",
    description: "Contact the team and describe your cleaning needs.",
  },
  {
    step: "02",
    title: "Request Your Quote",
    description: "Discuss your space and preferred services.",
  },
  {
    step: "03",
    title: "Choose Your Schedule",
    description: "Arrange a convenient cleaning time.",
  },
  {
    step: "04",
    title: "Enjoy a Fresh Space",
    description: "Experience a cleaner, more organized environment.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What cleaning services do you offer?",
    answer:
      "Beyond Cleaning Services offers residential cleaning, deep cleaning, commercial cleaning, move-in/move-out cleaning, Airbnb & rental turnovers, post-construction cleaning, organization services, and custom add-on services.",
  },
  {
    question: "Do you provide residential and commercial cleaning?",
    answer:
      "Yes. We clean both homes and commercial spaces such as offices, retail spaces, and business environments with flexible scheduling options.",
  },
  {
    question: "Can I request a deep cleaning?",
    answer:
      "Yes. Deep cleaning covers top-to-bottom detailing including baseboards, blinds, ceiling fans, appliances, and hard-to-reach areas.",
  },
  {
    question: "Do you offer move-in and move-out cleaning?",
    answer:
      "Yes. We provide detailed property cleaning to prepare spaces before moving in or after moving out.",
  },
  {
    question: "Can I customize my cleaning service?",
    answer:
      "Yes. You can add personalized options such as interior windows, refrigerators, ovens, laundry, dishes, and organization work.",
  },
  {
    question: "How can I request a free quote?",
    answer:
      "Fill out the Free Quote form on this page, call us at 1 765-432-5179, or email beyondcleaningservices123@gmail.com to discuss your space.",
  },
  {
    question: "Do you offer recurring cleaning schedules?",
    answer:
      "We offer flexible cleaning options tailored to your needs. Reach out directly to discuss recurring scheduling availability for your property.",
  },
];