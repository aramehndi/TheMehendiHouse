const phoneNumber = "+91 7654012993";
const whatsappNumber = phoneNumber.replace(/\D/g, "");

export const businessInfo = {
  name: "The Mehendi House",
  tagline: "The art of celebration",
  description:
    "Celebrating traditions through beautiful mehendi art. Discover elegant designs and create unforgettable memories with MehendiHouse.",
  address: "Arrah, Bihar, India",
  phone: phoneNumber,
  phoneHref: `tel:${phoneNumber.replace(/\s/g, "")}`,
  whatsappHref: `https://wa.me/${whatsappNumber}`,
  email: "themehendihouse01@gmail.com",
  instagramUrl:
    "https://www.instagram.com/the_mehendihouse01?knvt=MXJ0eHZnZGZiZWx1cQ==",
  facebookUrl: "https://www.facebook.com/share/1FAmFCBtWD/",
};
