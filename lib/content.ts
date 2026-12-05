/**
 * So Smile Dental Clinic — site content.
 *
 * VERIFIED = from the clinic's public Google Business listing (crawled
 * 5 Dec 2026 — rating, review count, hours, address, phone, services,
 * accessibility, payments) and the patient reviews on that listing.
 * The clinic has NO live website of its own (sosmile.site is listed in a
 * directory but does not resolve) and NO published email. No Facebook or
 * Instagram profile for this clinic was found. Do not invent prices,
 * degrees, testimonials, services, hours or claims — mark anything
 * unverified clearly.
 *
 * NOTE on hours: Google lists the clinic as open 12:00 PM – 3:00 AM every
 * day (two recent crawls agree; one older crawl said 2:00 AM). Unusually
 * late hours — the clinic should confirm them.
 */

export const clinic = {
  name: "So Smile Dental Clinic",
  shortName: "So Smile Dental",
  tagline: "Braces, whitening & family dentistry · Johar Town, Lahore",
  // VERIFIED (Google listing): phone 0341 0058001.
  phoneDisplay: "0341 0058001",
  phoneTel: "+923410058001",
  whatsappUrl:
    "https://wa.me/923410058001?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20So%20Smile%20Dental%20Clinic.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923410058001?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20So%20Smile%20Dental%20Clinic.",
  // No social profiles found for this clinic — intentionally absent.
  // VERIFIED (Google listing): Near G1 Market, 222, E1 Block, Phase 1,
  // Johar Town, Lahore, 54782, Pakistan. Also listed as near LGS Boys
  // School (same block).
  address:
    "Near G1 Market, 222, Block E1, Phase 1, Johar Town, Lahore 54782",
  addressShort: "Near G1 Market, Block E1, Johar Town, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=So+Smile+Dental+Clinic+Johar+Town+Lahore",
  // VERIFIED (Google listing, crawled 5 Dec 2026): 4.9 stars, 155 reviews.
  rating: "4.9",
  reviewCount: 155,
  doctors: {
    lead: {
      name: "Dr. Ali Hassan",
      title: "Dentist",
      initials: "AH",
      // VERIFIED (Google reviews): the most-mentioned doctor, by far.
      // Patients say he is professional, skilled and polite, explains
      // each step clearly, and that the treatment is painless. Most
      // reviews name him for braces and for scaling & polishing.
      bio: "Dr. Ali Hassan is the doctor patients mention most. Their words, again and again: professional, skilled and polite — he explains each step clearly, so you always know what is happening and what it will cost. Most patients here come to him for braces, and for scaling & polishing.",
    },
  },
};

// VERIFIED (Google listing, crawled 5 Dec 2026): every day
// 12:00 PM – 3:00 AM.
export const hours: { day: string; time: string }[] = [
  { day: "Monday – Sunday", time: "12:00 PM – 3:00 AM" },
];

export const hoursNote =
  "Open 7 days — 12:00 PM–3:00 AM every day";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are VERIFIED from the clinic's Google description
// (general dentistry, cosmetic procedures, teeth whitening, braces, root
// canal treatment, emergency dental care), its Google services
// (teeth whitening, dental implants, braces / C-Ortho incl. clear
// aligners) and its patient reviews (scaling & polishing, laser
// fillings). Blurbs are factual definitions of each treatment, not
// invented claims.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Braces & Clear Aligners",
    blurb:
      "Straighten crooked or crowded teeth — with traditional metal braces or clear aligners (Invisalign). The treatment patients here mention most, for teenagers and adults alike.",
    items: [
      "Traditional metal braces",
      "Clear aligners (Invisalign)",
      "Crooked teeth, gaps & bite issues",
    ],
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist examining a patient's teeth with a mirror",
  },
  {
    title: "Teeth Whitening",
    blurb:
      "Safe and effective whitening for a brighter smile — the clinic's own description of the treatment. A quick, in-clinic way to lift stains and brighten your smile.",
    items: [
      "Safe, effective whitening",
      "Lifts stains for a brighter smile",
      "Done in-clinic",
    ],
    image:
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Toothbrushes and eucalyptus on a clean white surface",
  },
  {
    title: "Root Canal Treatment",
    blurb:
      "Root canal treatment treats infection or damage inside a tooth — and saves the tooth instead of removing it. Patients here call the treatment painless.",
    items: [
      "Saves an infected tooth",
      "Relief from toothache",
      "Patients call it painless",
    ],
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist with magnification loupes treating a patient",
  },
  {
    title: "Dental Implants",
    blurb:
      "A strong, natural-looking fix for a missing tooth: an implant root topped with a natural-looking crown. Eat, smile and speak like yourself again.",
    items: [
      "A permanent fix for a missing tooth",
      "Looks and feels natural",
    ],
  },
  {
    title: "Scaling & Polishing",
    blurb:
      "A professional cleaning removes plaque, tartar and surface stains — above and below the gum line. The starting point for healthy gums and fresh breath.",
    items: [
      "Removes plaque & tartar",
      "Fresher breath, healthier gums",
    ],
  },
  {
    title: "Tooth Fillings",
    blurb:
      "Fillings repair a decayed or damaged tooth — including the laser fillings patients here mention. Tooth-coloured, so they blend in with your smile.",
    items: [
      "Tooth-coloured fillings",
      "Laser fillings",
    ],
  },
  {
    title: "Cosmetic Dentistry",
    blurb:
      "Cosmetic procedures for a smile you are proud to show — whitening, shaping and the finishing touches that make the difference.",
    items: [
      "Cosmetic procedures",
      "A brighter, more confident smile",
    ],
  },
  {
    title: "Emergency Dental Care",
    blurb:
      "Toothache, a chipped tooth or a lost filling — emergency dental care is part of what the clinic offers, and it stays open late, till 3 in the morning.",
    items: [
      "Toothache & urgent care",
      "Open late — till 3:00 AM",
    ],
  },
];

// VERIFIED numbers only — Google rating/reviews (155), team size
// (2 named dentists in the clinic's reviews), and the count of
// treatments on the clinic's own services list (8).
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 155, label: "Google reviews", sub: "From real patients" },
  { value: 4.9, decimals: 1, suffix: " / 5", label: "Average rating", sub: "On Google" },
  { value: 2, label: "Dentists on the team", sub: "Led by Dr. Ali Hassan" },
  { value: 8, label: "Treatments under one roof", sub: "Braces to emergency care" },
];

// VERIFIED (Google reviews). No degrees or specialties claimed — roles
// are what the listings and reviews say.
export const team: { name: string; role: string; initials: string }[] = [
  { name: "Dr. Ali Hassan", role: "Dentist — braces & scaling; the doctor patients mention most", initials: "AH" },
  { name: "Dr. Tehreem", role: "Dentist — fillings & cleaning", initials: "T" },
];

// Reviews are PARAPHRASES of real patient feedback from the clinic's Google
// listing — never word-for-word quotes. Labelled as such on-page, with the
// public reviewer's first name as shown on Google.
export const reviews: { quote: string; note: string }[] = [
  {
    quote:
      "I'm getting my braces done by Dr. Ali Hassan, and I'm extremely happy with it. He is professional, kind and attentive to every detail, and explains each step so I always know what's happening. My smile is already visibly better — and the whole team is friendly, the clinic clean and welcoming.",
    note: "Paraphrase of a Google review — Raja Waseem K., braces treatment with Dr. Ali Hassan.",
  },
  {
    quote:
      "I came in for several procedures and So Smile answered every question I had. Dr. Ali Hassan did my scaling and polishing — he explained the situation, the time it would take and the cost, all upfront. I'm very satisfied.",
    note: "Paraphrase of a Google review — Malik A., scaling & polishing.",
  },
  {
    quote:
      "I was scared before my root canal, but the doctor handled everything professionally and smoothly. The treatment was completely painless and I'm fully satisfied. Highly recommended for anyone looking for a reliable dentist.",
    note: "Paraphrase of a Google review — Muhammad S., root canal treatment.",
  },
  {
    quote:
      "Dr. Ali isn't just a doctor — he's a magician. A clean, well-organised clinic with extremely courteous and cooperative staff.",
    note: "Paraphrase of a Google review — Awoon R.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Every day, 12:00 PM to 3:00 AM — seven days a week. Call or WhatsApp 0341 0058001 before you come and we will confirm a time.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp 0341 0058001, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do you do braces and clear aligners?",
    a: "Yes — braces are the treatment patients here mention most. The clinic offers traditional metal braces and clear aligners (Invisalign) for crooked teeth, overcrowding, gaps and bite issues. Dr. Ali Hassan leads the orthodontic care.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. Patients here say the treatment was painless and the doctors professional, skilled and polite — and the clinic is clean and welcoming.",
  },
  {
    q: "What if I have a dental emergency?",
    a: "Tooth pain, a chipped tooth or a lost filling — call us at 0341 0058001. Emergency dental care is part of what the clinic offers, and the clinic is open late, till 3:00 AM.",
  },
  {
    q: "How can I pay?",
    a: "Debit cards, credit cards and NFC mobile payments are all accepted — and payment plans are available.",
  },
  {
    q: "Do I need an appointment?",
    a: "It is best to book ahead. Call or WhatsApp 0341 0058001 and we will give you the nearest available time.",
  },
  {
    q: "Where exactly are you?",
    a: "Near G1 Market, 222, Block E1, Phase 1, Johar Town, Lahore — also near LGS Boys School. Call or WhatsApp 0341 0058001 if you need directions.",
  },
];
