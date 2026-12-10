// ---------------------------------------------------------------------------
// EDIT THIS FILE ONLY. It holds every link and contact detail on the site.
// Lines marked TODO are placeholders. Replace them with your real values.
// ---------------------------------------------------------------------------

export const site = {
  name: "Saurinku",
  tagline: "Your Speed",
  // TODO: replace with your real WhatsApp number, in international form,
  // with no spaces or plus sign. Example: 2348012345678
  whatsappNumber: "2348000000000",
  // TODO: replace with your real email address.
  email: "hello@saurinku.com",
  // TODO: paste the Saurinku Data WhatsApp group invite link here.
  // Example: "https://chat.whatsapp.com/XXXXXXXXXXXXXX"
  // Until you add it, the join buttons open a private WhatsApp chat instead.
  whatsappGroupUrl: "",
};

// Builds a WhatsApp link with a message already typed for the customer.
export function whatsappLink(message) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Builds the link for the "join the group" buttons.
// It uses your group invite when you add one, and a private chat until then.
export function whatsappGroupLink(fallbackMessage) {
  if (site.whatsappGroupUrl) return site.whatsappGroupUrl;
  return whatsappLink(fallbackMessage);
}

export function mailLink(subject) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}

// The date Saurinku Data goes live. Keep the +01:00 (West Africa Time).
export const dataLaunchDate = "2026-12-19T00:00:00+01:00";

export const businesses = [
  {
    id: "logistics",
    name: "Saurinku Logistics",
    line: "Movement, on time.",
    description:
      "Pickup, haulage and last-mile delivery for people and businesses that cannot afford delays.",
    status: "live",
    statusLabel: "In operation",
    // The card and the page link to the Saurinku Logistics page on this site.
    // Set href only if Logistics moves to its own website later.
    href: null,
    page: "/logistics",
  },
  {
    id: "data",
    name: "Saurinku Data",
    line: "Every top-up, in seconds.",
    description:
      "Airtime, mobile data, bills and wallet services on one fast, simple platform.",
    status: "launching",
    statusLabel: "Launching 19 Dec 2026",
    // TODO: replace with the real Saurinku Data platform address.
    href: "https://data.saurinku.com",
    page: "/data",
  },
  {
    id: "autos",
    name: "Saurinku Autos",
    line: "The right vehicle, faster.",
    description:
      "Vehicle sales and support for buyers who want clear prices and quick turnaround.",
    status: "planned",
    statusLabel: "In the pipeline",
    href: null,
  },
  {
    id: "foods",
    name: "Saurinku Foods",
    line: "Good food, without the wait.",
    description:
      "Supply, distribution and delivery of everyday food products to homes and businesses.",
    status: "planned",
    statusLabel: "In the pipeline",
    href: null,
  },
  {
    id: "properties",
    name: "Saurinku Properties",
    line: "Space that works for you.",
    description:
      "Land, homes and commercial space, handled with clear terms from first call to keys.",
    status: "planned",
    statusLabel: "In the pipeline",
    href: null,
  },
];

export const values = [
  {
    title: "Speed",
    text: "We answer, we move and we deliver in good time. That is the promise behind the name.",
  },
  {
    title: "Clarity",
    text: "Clear prices, clear terms and real updates. No surprises after you have paid.",
  },
  {
    title: "One standard",
    text: "Every business carries the same name and the same standard of service.",
  },
];

export const quoteMessage =
  "Hello Saurinku Logistics, I would like a price.\n\nWhat:\nPickup:\nDelivery:\nWhen:";

export const logisticsServices = [
  {
    title: "Pickup and last-mile delivery",
    text: "We collect from your door or your shop and deliver to the doorstep. You get a message when the goods are on the way.",
  },
  {
    title: "Haulage",
    text: "Larger loads moved across town or between cities. Tell us the size and the weight, and we will send a vehicle that fits.",
  },
  {
    title: "Scheduled runs",
    text: "Stock moves on a set day and time, week after week, for shops and businesses that cannot run out.",
  },
];

export const logisticsSteps = [
  {
    title: "Send the details",
    text: "Tell us what the goods are, where they are, where they go, and when. A photo helps.",
  },
  {
    title: "Get one clear price",
    text: "We send one price before anything moves. No charges appear later.",
  },
  {
    title: "Stay informed",
    text: "You hear from us at pickup and at delivery, so you can plan the rest of your day.",
  },
];

export const dataFeatures = [
  {
    title: "Airtime and data",
    text: "Buy for yourself or send to any network. The top-up lands in seconds.",
  },
  {
    title: "Bills",
    text: "Pay electricity, TV and internet bills from one place, with a record of each payment.",
  },
  {
    title: "Wallet",
    text: "Keep a balance, pay from it, and see every movement in one list.",
  },
];
