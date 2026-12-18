// Real content from src/content/*.ts, so every mock shows the actual portfolio.
window.KO = {
  featured: [
    { slug: 'hakum-auto-care', name: 'Hakum Auto Care', cat: 'Automotive', sum: 'A high-impact customer site paired with tools for branches, queues, inquiries, and operations.', url: 'https://hakumautocare.com', img: 'hakum-auto-care.webp', bg: '#0a0a0a', fg: '#fff' },
    { slug: 'casa-uno-villas', name: 'Casa Uno Villas', cat: 'Hospitality', sum: 'A serene villa experience designed around private pools, effortless discovery, and direct booking.', url: 'https://casa-uno-villas.vercel.app', img: 'casa-uno-villas.jpg', bg: '#1d36ff', fg: '#fff' },
    { slug: 'buff-coffee', name: 'Buff Coffee Club', cat: 'Retail', sum: 'Coffee, comfort, and a little extra shine—an ordering-first storefront with branch discovery built in.', url: 'https://buffcoffee.vercel.app', img: 'buff-coffee.jpg', bg: '#f4e4d2', fg: '#0a0a0a' },
    { slug: 'tela-park', name: 'Tela Park', cat: 'Sports & Wellness', sum: 'Fourteen courts in Las Piñas—open play, coaching, and a booking flow for a growing community.', url: 'https://telaparkproject.vercel.app', img: 'tela-park.jpg', bg: '#101f38', fg: '#fff' },
    { slug: 'picklepro', name: 'PicklePro', cat: 'Software & Systems', sum: 'Rate your game, get a plan, see your progress: a coaching app with Pickle as your guide.', url: 'https://picklepro.kirkorino.com', img: 'picklepro.jpg', bg: '#e4eed8', fg: '#0a0a0a' },
    { slug: 'pasan-film', name: 'PASAN', cat: 'Film & Media', sum: 'Some losses are buried. Others are carried. A dark, cinematic home for a short horror film, streaming free.', url: 'https://pasanfilm.site', img: 'pasan-film.jpg', bg: '#0b0b0b', fg: '#fff' },
    { slug: 'cafe-1023', name: 'Cafe 10/23', cat: 'Hospitality', sum: 'A garden cafe in Imus, Cavite—built around family, creativity, good food, and gathering.', url: 'https://cafe1023.vercel.app', img: 'cafe-1023.jpg', bg: '#e3ddc8', fg: '#0a0a0a' },
    { slug: 'el-poco-cantina', name: 'El Poco Cantina', cat: 'Hospitality', sum: 'Birria, burritos, and tacos across Malate and Sampaloc—an appetite-first site for two branches.', url: 'https://elpococantina.vercel.app', img: 'el-poco-cantina.jpg', bg: '#f2b544', fg: '#0a0a0a' },
    { slug: 'oasis-pickleball', name: 'Oasis Pickleball Courts', cat: 'Sports & Wellness', sum: 'Covered courts in Molino, Bacoor—daily open play, rentals, and coaching, bookable in under a minute.', url: 'https://oasispickleph.vercel.app', img: 'oasis-pickleball.jpg', bg: '#0f4d4a', fg: '#fff' },
    { slug: 'kaen-manila', name: 'Kaen Manila', cat: 'Hospitality', sum: 'A vivid restaurant experience built around fire, produce, people, and appetite.', url: 'https://kaenmanila.vercel.app', img: 'kaen-manila.avif', bg: '#ee5b2f', fg: '#0a0a0a' },
    { slug: 'skycourt', name: 'SkyCourt', cat: 'Sports & Wellness', sum: 'A vibrant rooftop pickleball destination built for clear venue discovery and booking.', url: 'https://skycourtrooftop.vercel.app', img: 'skycourt.webp', bg: '#d6c7ff', fg: '#0a0a0a' },
    { slug: 'que-perfumery', name: 'Que Perfumery', cat: 'Retail', sum: 'A scent-led storefront designed to make signature-fragrance discovery feel personal.', url: 'https://queperfumery.vercel.app', img: 'que-perfumery.jpg', bg: '#e9d7dc', fg: '#0a0a0a' },
  ],
  archive: [
    ['Everyhype Store', 'Retail'], ['Carport Wheels', 'Automotive'], ['Optrizo Dentistry', 'Healthcare'],
    ['Linaw Finance', 'Software & Systems'], ['ParkSYS', 'Software & Systems'], ['CarSys / Apex Autohaus', 'Software & Systems'],
    ['Wave Bar & Restaurant', 'Hospitality'], ['Cochi by Marvin', 'Hospitality'], ['Adz Garage', 'Automotive'],
    ['Vital Mpact', 'Sports & Wellness'], ['PickQue', 'Sports & Wellness'], ['Delta Sports Arena', 'Sports & Wellness'],
    ['Dink Arena PH', 'Sports & Wellness'], ['MobileCart PH', 'Retail'], ['Currency Conversion Simulator', 'Software & Systems'],
    ['Suncolor Graphics', 'Business Services'], ['RepMetric / 360', 'Software & Systems'], ['Reservation', 'Hospitality'],
  ],
  steps: [
    ['Discovery', 'Understand the business first'],
    ['Direction', 'Decide before designing'],
    ['Design + build', 'One person, end to end'],
    ['Launch + aftercare', 'Shipped, then supported'],
  ],
  mail: 'mailto:kirkorino@gmail.com?subject=Project%20inquiry%20for%20Kirk%20Orino',
  img: (f) => '../public/previews/' + f,
  arrow: '<svg class="ar" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6"/></svg>',
}
window.KO.cats = [...new Set([...window.KO.featured.map((p) => p.cat), ...window.KO.archive.map((a) => a[1])])]
