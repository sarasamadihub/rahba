export const site = {
  name: "Rahba Center",
  url: "https://rahba-center.vercel.app",
  phoneDisplay: "+212 653 65 12 25",
  phoneTel: "+212653651225",
  whatsapp: "212653651225",
  email: "Contact.rahba@gmail.com",
  instagram: "https://www.instagram.com/rahba.center/",
  instagramHandle: "@rahba.center",
  followers: "7,000+",
  address: {
    en: "Beni Dibane, near Al Hassani Bakery, opposite Al Qantara Mosque, Tangier",
    ar: "بني ديبان، قرب مخبزة الحساني، قبالة مسجد القنطرة، طنجة",
  },
  mapQuery: "Beni Dibane Tanger",
  /**
   * Hero video (VSL). Set ONE of them:
   * - youtubeId: the id from a YouTube link (youtube.com/watch?v=<id>)
   * - mp4: a file in /public, e.g. "/videos/rahba-vsl.mp4"
   * While both are empty the hero shows the poster with a "coming soon" label.
   */
  vsl: { youtubeId: "", mp4: "" },
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
