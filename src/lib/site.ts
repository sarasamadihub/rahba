export const site = {
  name: "Rahba Center",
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
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
