/**
 * Business details shown across the site.
 * Replace every value marked TODO before going live.
 */
export const site = {
  name: "Lino & Loom",
  tagline: "Hand-carved in India",
  description:
    "Hand-carved linocut prints, cards, notebooks and textiles. One carving, printed on paper and cloth.",
  // TODO: replace with the real address once the domain is registered.
  email: "hello@your-domain.in",
  // TODO: replace with the real handle once it is secured.
  instagram: "linoandloom",
  // TODO: WhatsApp number in international format, digits only (e.g. 919876543210).
  whatsapp: "910000000000",
  freeShippingAbove: 999,
  flatShipping: 99,
  year: new Date().getFullYear(),
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
