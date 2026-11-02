export const site = {
  name: "CAC FITA London City of Refuge",
  shortName: "City of Refuge",
  city: "London, Ontario",
  domain: "https://cacfitacityofrefuge.ca",
  parent: "Christ Apostolic Church — First in the Americas",
  parentUrl: "https://cacfirstintheamericas.org/",
  movement: "Rooted in Faith Together",
  joinUrl: "https://cityofrefuge.pewly.app/join",
  venue: "Courtyard by Marriott London",
  addressLines: ["864 Exeter Road", "London, Ontario, Canada", "N6E 1L5"],
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=864+Exeter+Road+London+Ontario+N6E+1L5",
  gatherings: [
    { day: "Sunday", date: "November 15, 2026", shortDate: "November 15" },
    { day: "Sunday", date: "November 29, 2026", shortDate: "November 29" },
  ],
} as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/cacfitacityofrefuge/" },
  { label: "Facebook", href: "#", placeholder: "FACEBOOK_URL" },
  { label: "TikTok", href: "https://www.tiktok.com/@cacfitacityofrefuge" },
  { label: "YouTube", href: "#", placeholder: "YOUTUBE_URL" },
  { label: "WhatsApp", href: "https://chat.whatsapp.com/LBfCDh5L0mr4UTf0PEsUAq" },
] as const;

export const expectations = [
  { title: "Worship", copy: "Christ-centred worship with room to respond authentically." },
  { title: "Prayer", copy: "A community that prays together and grows together." },
  { title: "The Word", copy: "Practical biblical teaching for everyday life." },
  { title: "Community", copy: "Real relationships that continue beyond a gathering." },
  { title: "Families", copy: "A welcoming place for every generation." },
  { title: "Purpose", copy: "Space to discover, serve and live your faith." },
] as const;
