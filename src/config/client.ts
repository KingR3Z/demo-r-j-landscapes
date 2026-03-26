export const client = {
  // Business Details
  name: "R & J Landscapes",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Aylesbury.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "01923 961188",
  email: "",
  website: "",

  // Location
  address: "Aylesbury",
  city: "Aylesbury",
  county: "",
  postcode: "",
  basedIn: "Aylesbury",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "7",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Chirag Pradhan", rating: 5, text: "Jason and his team absolutely nailed it! From the initial meeting, Jason knew exactly what we wanted and carried out the works efficiently and professionally. The team Jason sent were very courteous and a pleasant to deal with. I was also …  ", date: "11 months ago" },
    { name: "Suzy Stevenson", rating: 5, text: "Very pleased with R&J landscapes. Jason and team are all extremely professional and reliable and work was completed to a high quality. We received a detailed, transparent quote after an on-site consultation. Jason and his team were able to …  +3 ", date: "3 years ago" },
    { name: "graham fisher", rating: 5, text: "Very pleased with the quality of work and standard of finish. Work involved removal of front door step, replacing with a large area of porcelain paving, steps to front door and a ramp for wheelchair access. Communication was good and the site was kep", date: "3 months ago" },
    { name: "Daphne Robinson", rating: 5, text: "Thank you so much for your review. We hope you fully enjoy your new garden for many years to come.", date: "2 years ago" },
    { name: "Lindsay Oakman", rating: 5, text: "Could not be happier, it was an absolute delight to work with everyone at R & J Landscapes, its not often you can say that these days, their work was first class, they even took away my old fence for me which was not part of the original quote! I wou", date: "6 months ago" },
    { name: "Keith Puleston", rating: 5, text: "We had a long and old flagstone garden path that needed replacement.  We had several quotes and Jason came and provided an estimate for block paving.  His professional approach was obvious, and also his quote was the highest, but we went …    Respo", date: "11 months ago" },
    { name: "David Howells", rating: 5, text: "I needed a number of fence panels replacing and a new wooden side gate installed. Jason came round to survey the site and provided an estimated cost. He clearly explained some options so that my needs could be met. He also provided an …  ", date: "8 months ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "R & J Landscapes | Landscaper in Aylesbury",
    description: "Professional landscaper in Aylesbury. 5.0-star rated on Google. Call for a free quote.",
  },
};
