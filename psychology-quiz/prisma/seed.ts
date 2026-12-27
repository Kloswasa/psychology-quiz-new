import { PrismaClient } from '@prisma/client';
import type { RiasecType } from '../lib/types';

const prisma = new PrismaClient();

type Destination = { name: string; reason: string; url?: string; imageUrl?: string };

const travelerTypes: Array<{
  riasecType: RiasecType;
  title: string;
  description: string;
  imageUrl: string;
  shareImageUrl: string;
  destinations: Destination[];
  tips: string[];
  trivia: string[];
}> = [
  {
    riasecType: 'REALISTIC',
    title: 'The Adventure Seeker',
    description:
      'You thrive in the outdoors and seek hands-on experiences that challenge and energize you.',
    imageUrl: '/images/types/REALISTIC.png',
    shareImageUrl: '/images/share/adventure-seeker.png',
    destinations: [
      {
        name: "Old Melbourne Ghost Tour",
        reason: "A spooky night walk through Melbourne’s haunted history and hidden laneways",
        url: "https://kkday.sjv.io/xJJNmv",
        imageUrl: '/images/destinations/old-melbourne-ghost-tour.webp',
      },
      {
        name: "Great Ocean Road Skydiving Experience",
        reason: "Tandem skydive with insane coastal views over one of Australia’s most iconic roads",
        url: "https://kkday.sjv.io/k44okd",
        imageUrl: '/images/destinations/great-ocean-road-skydiving.jpeg',
      },
      {
        name: "Bondi Beach Surf Lesson | Sydney",
        reason: "Learn to surf at Australia’s most famous beach with beginner-friendly coaching",
        url: "https://kkday.sjv.io/xJJNm1",
        imageUrl: '/images/destinations/bondi-beach-surf-lesson.webp',
      },
      {
        name: "Melbourne Tandem Skydiving Experience | Victoria",
        reason: "Hit 15,000 ft for a proper adrenaline rush close to Melbourne",
        url: "https://kkday.sjv.io/Pzz6Ae",
        imageUrl: '/images/destinations/melbourne-tandem-skydiving.webp',
      },
      {
        name: "Melbourne City Moonlight Kayak Tour",
        reason: "Night kayaking with city lights — super unique way to see Melbourne after dark",
        url: "https://kkday.sjv.io/k44okL",
        imageUrl: '/images/destinations/melbourne-moonlight-kayak.webp',
      },
      {
        name: "Fishing & Beer Tasting Day Tour | Bellarine Peninsula",
        reason: "A fun outdoors day combining fishing vibes with local beer tastings",
        url: "https://kkday.sjv.io/aNNWYR",
        imageUrl: '/images/destinations/bellarine-fishing-beer-tasting.webp',
      },
      {
        name: "Hunter Valley Hot Air Balloon Experience | Australia",
        reason: "Sunrise balloon flight over vineyards — dreamy views and great for photos",
        url: "https://kkday.sjv.io/Jkkmoq",
        imageUrl: '/images/destinations/hunter-valley-hot-air-balloon.webp',
      },
      {
        name: "Skydiving Wollongong (With Transfer) from Sydney | NSW",
        reason: "Skydive near Wollongong for epic coastline + easy transfer from Sydney",
        url: "https://kkday.sjv.io/ZVVyJX",
        imageUrl: '/images/destinations/wollongong-skydiving.jpeg',
      },
      {
        name: "Sydney Harbour BridgeClimb",
        reason: "Guided climb to the 134 m summit, with day, twilight, and night sessions.",
        url: "kkday.com/product/579427",
        imageUrl: '/images/destinations/sydney-harbour-bridgeclimb.webp',
      },
      {
        name: "Sydney Harbour BridgeClimb",
        reason: "Guided climb to the 134 m summit, with day, twilight, and night sessions.",
        url: "kkday.com/product/579427",
        imageUrl: '/images/destinations/sydney-harbour-bridgeclimb.webp',
      },
      {
        name: "Grand Canyon Walking Track",
        reason: "Walking track through the Grand Canyon, with views of the canyon and the Colorado River.",
        url: "https://www.nationalparks.nsw.gov.au/things-to-do/walking-tracks/grand-canyon-track",
        imageUrl: '/images/destinations/grand-canyon-walking-track.webp',
      },
    ],
    tips: [
      'Slip, slop, slap — sunscreen, hat, and long sleeves are non‑negotiable in the Aussie sun.',
      'Book skydives, surf lessons, and kayak tours in advance; popular spots fill up in peak season.',
      'Check surf and weather conditions (BOM and local surf cams) before heading to beaches or trails.',
      'Slow down a little—keep safety in mind and match the group’s pace.',
      'Like a kangaroo, cover ground in steady hops and rest in the shade when the day heats up.'
    ],
    trivia: [
      "The Great Ocean Road is one of the world's most scenic coastal drives, stretching 243 km along Victoria.",
      "Australia has over 10,000 beaches — you could visit a new one every day for 27 years.",
      "Uluru is taller than the Eiffel Tower and sacred to the Anangu people.",
      "In many Aboriginal art traditions, kangaroos stand for strength and resilience.",
      "Red kangaroos can hop at up to 64 km/h, using their tail for balance.",
    ],
  },
  {
    riasecType: 'INVESTIGATIVE',
    title: 'The Cultural Explorer',
    description:
      'Curious and analytical, you love destinations rich with history, science, and discovery.',
    imageUrl: '/images/types/INVESTIGATIVE.png',
    shareImageUrl: '/images/share/cultural-explorer.png',
    destinations: [
    
      {
        name: "Sovereign Hill Entry Ticket + Optional Mine Tour | Melbourne",
        reason: "Step into Australia’s gold-rush era with immersive streets, shops, and an optional mine tour",
        url: "https://kkday.sjv.io/X44XoX",
        imageUrl: '/images/destinations/sovereign-hill.webp',
      },
      // {
      //   name: "90-Minute Dawn Discovery Tour at Wildlife Wonders | Victoria",
      //   reason: "Early-morning guided wildlife walk for close-up native animal encounters in a peaceful setting",
      //   url: "https://kkday.sjv.io/zzz2Xr",
      //   imageUrl: '/images/destinations/wildlife-wonders-dawn-tour.webp',
      // },
      {
        name: "Yarra Valley Wine Tour from Melbourne | Victoria",
        reason: "A classic day trip for wine tasting, beautiful vineyards, and relaxing countryside views",
        url: "https://kkday.sjv.io/0GGdXR",
        imageUrl: '/images/destinations/yarra-valley-wine-tour.webp',
      },
      {
        name: "Sydney Opera House Official Backstage Tour with Breakfast | Australia",
        reason: "Go behind the scenes at the Opera House and start the day with breakfast — iconic and premium",
        url: "https://kkday.sjv.io/n442jA",
        imageUrl: '/images/destinations/sydney-opera-house-backstage-tour.webp',
      },
      {
        name: "Hunter Valley Wineries Colourful Day Trip | Hunter Valley Departure",
        reason: "Small-group winery day with tastings and a fun, social vibe in Hunter Valley",
        url: "https://kkday.sjv.io/OYYmoW",
        imageUrl: '/images/destinations/hunter-valley-wineries-day-trip.webp',
      },
      {
        name: "Secrets of Pearling + Farm Cruise + Oyster Tasting | New South Wales",
        reason: "A unique mix of river cruise + pearling/farm insight + fresh oyster tasting (with optional transfer)",
        url: "https://kkday.sjv.io/2RRWX7",
        imageUrl: '/images/destinations/secrets-of-pearling-farm-cruise.webp',
      },
      {
        name: "Broken Bay Pearl Shell to Showroom Tour | New South Wales",
        reason: "Learn how pearls go from shell to finished jewellery — niche, educational, and super different",
        url: "https://kkday.sjv.io/4aaWRn",
        imageUrl: '/images/destinations/broken-bay-pearl-tour.jpeg',
      },
      {
        name: "Sydney Opera House Official Architectural Tour (English) | Australia",
        reason: "A 1-hour deep dive into the Opera House design story — perfect if you love architecture",
        url: "https://kkday.sjv.io/yZZmE3",
        imageUrl: '/images/destinations/sydney-opera-house-architectural-tour.webp',
      },
      {
        name: "Tram Museum | Melbourne",
        reason: "A chill, local Melbourne experience to explore vintage trams and transport history",
        url: "https://www.visitvictoria.com/regions/melbourne/see-and-do/art-and-culture/history-and-heritage/melbourne-tram-museum",
        imageUrl: '/images/destinations/melbourne-tram-museum.jpeg',
      },
      {
        name: "Tribal Warrior Aboriginal Cultural Cruise",
        reason: "Harbour cruise with Dreamtime stories, a Clark Island visit, and a cultural performance.",
        url: "https://www.tribalwarrior.org/cultural-cruises",
        imageUrl: '/images/destinations/tribal-warrior-aboriginal-cultural-cruise.webp',
      },
    ],
    tips: [
      'Pre-book Aboriginal cultural experiences and museum entry (e.g. NMA, MONA, Australian Museum).',
      'Download apps or guides for national parks and heritage sites before you hit patchy coverage.',
      'Plan rest days — Australia’s distances are huge; factor in travel time between cities and regions.',
      'Zoom out regularly—don’t get stuck in details that slow you down.',
      'Like a platypus, slow down, close out the noise, and hunt for the small details others miss.'
    ],
    trivia: [
      'The National Museum of Australia holds over 250,000 objects telling the story of the continent.',
      'Aboriginal culture is the oldest continuous culture on Earth — at least 65,000 years.',
      'MONA in Hobart is one of the world’s most provocative private museums, carved into a cliff.',
      'In some Aboriginal stories, the platypus stands for individuality and being at peace alone.',
      'A platypus closes its eyes, ears, and nose underwater and hunts by sensing electric signals.',
    ],
  },
  {
    riasecType: 'ARTISTIC',
    title: 'The Creative Wanderer',
    description:
      'You seek expressive, unique, and inspirational places—art, design, and creative scenes.',
    imageUrl: '/images/types/ARTISTIC.png',
    shareImageUrl: '/images/share/creative-wanderer.png',
    destinations: [
      {
        name: "Fitzroy Market",
        reason: "Weekend browsing for local makers, vintage finds, and a classic Melbourne neighbourhood vibe",
        url: "https://www.fitzroymarket.com/",
        imageUrl: '/images/destinations/fitzroy-market.jpg',
      },
      {
        name: "Melbourne Foodies Bucket List Experience | Victoria",
        reason: "A curated foodie experience to try standout bites and discover Melbourne’s food culture",
        url: "https://kkday.sjv.io/MKKNoq",
        imageUrl: '/images/destinations/melbourne-foodies-bucket-list.webp',
      },
      {
        name: "LEGOLAND Discovery Centre Melbourne Ticket | Victoria",
        reason: "Indoor LEGO-themed attraction — fun, interactive, and easy for a light activity day",
        url: "https://kkday.sjv.io/KBBZ2N",
        imageUrl: '/images/destinations/legoland-discovery-centre-melbourne.webp',
      },
      {
        name: "2025 Great Opera Hits at the Sydney Opera House | Sydney",
        reason: "A highlight show at an iconic venue — great if you want a cultural night out in Sydney",
        url: "https://kkday.sjv.io/9VVJx5",
        imageUrl: '/images/destinations/sydney-opera-house-great-opera-hits.jpeg',
      },
      {
        name: "Art Gallery of New South Wales & Museum of Contemporary Art Australia – Seasonal Exhibitions | Sydney",
        reason: "A flexible option for rotating exhibitions across two of Sydney’s top art spaces",
        url: "https://kkday.sjv.io/rEE2ev",
        imageUrl: '/images/destinations/agnsw-mca-seasonal-exhibitions.webp',
      },
      {
        name: "Art, Laneway, Arcade and Culture Tour",
        reason: "3-hour artist-led walk through Melbourne street art and arcades, finishing at Blender Studios.",
        url: "https://www.kkday.com/en-au/product/926890",
        imageUrl: '/images/destinations/art-laneway-arcade-and-culture-tour.webp',
      },
      {
        name: "NGV Triennial 2026",
        reason: "Contemporary art and design across NGV International. Free entry, 13 Dec 2026–11 Apr 2027.",
        url: "https://www.ngv.vic.gov.au/triennial-2026/home/",
        imageUrl: '/images/destinations/ngv-triennial-2026.jpg',
      },
    ],
    tips: [
      'Hit Melbourne’s laneway galleries and Sydney’s Art Gallery of NSW on weekday mornings for fewer crowds.',
      'Bring a sketchbook or camera — street art in Melbourne and Sydney is world‑class and ever‑changing.',
      'Explore weekend markets: The Rocks (Sydney), Queen Vic (Melbourne), Salamanca (Hobart) for local crafts and vibes.',
      'Set time checks—enjoy the scenery, but stay aware of the plan.',
      'Like a brolga, leave room in the day for a spontaneous stop, a photo, or a little dance.'
    ],
    trivia: [
      'Melbourne’s laneways host one of the southern hemisphere’s biggest street art scenes.',
      'The Sydney Opera House roof is made of over 1 million tiles and is a UNESCO World Heritage Site.',
      'MONA’s owner also runs Dark Mofo — Tasmania’s winter arts and music festival that draws crowds from across the country.',
      'In many Aboriginal cultures, the brolga is linked to dance, ceremony, and grace.',
      'Brolgas perform a courtship dance of leaps, bows, and wing displays, often for life.',
    ],
  },
  {
    riasecType: 'SOCIAL',
    title: 'The Connection Traveler',
    description:
      'You enjoy meeting people, group activities, and immersive local experiences.',
    imageUrl: '/images/types/SOCIAL.png',
    shareImageUrl: '/images/share/connection-traveler.png',
    destinations: [
      
      {
        name: "Phillip Island Penguin Parade & Moonlit Sanctuary Wildlife Park Day Tour | Melbourne",
        reason: "One-day wildlife bucket list: penguin parade + sanctuary visit, super iconic for visitors",
        url: "https://kkday.sjv.io/0GGdOR",
        imageUrl: '/images/destinations/phillip-island-penguin-parade.png',
      },
      {
        name: "CERES Community Environment Park (Brunswick East)",
        reason: "A wholesome Melbourne spot for sustainability, gardens, workshops, and community culture",
        url: "https://school.ceres.org.au/adultlearning/",
        imageUrl: '/images/destinations/ceres-community-environment-park.jpeg',
      },
      {
        name: "Irukandji Shark & Ray Encounters Admission Ticket | New South Wales",
        reason: "Get up close with sharks and rays in a guided encounter — memorable and a bit thrilling",
        url: "https://kkday.sjv.io/3kkdOM",
        imageUrl: '/images/destinations/irukandji-shark-ray-encounters.webp',
      },
      {
        name: "Melbourne Guided Chocolate Walking Tour",
        reason: "Join a small group for chocolate tastings through Melbourne laneways and arcades.",
        url: "https://www.kkday.com/en-au/product/926196",
        imageUrl: '/images/destinations/melbourne-guided-chocolate-walking-tour.webp',
      },
      {
        name: "Yarra River 2-Hour Guided Canoe Nature Tour",
        reason: "Join a small group canoe trip through Yarra Bend Park, with wildlife and river stories.",
        url: "https://www.kkday.com/en-au/product/926878",
        imageUrl: '/images/destinations/yarra-river-2-hour-guided-canoe-nature-tour.webp',
      },
      {
        name: "Sydney Harbour Theatrical Pirates Cruise",
        reason: "Join the crew on a tall ship for an interactive pirate show past the Opera House and Harbour Bridge.",
        url: "https://www.kkday.com/en-au/product/926315",
        imageUrl: '/images/destinations/sydney-harbour-theatrical-pirates-cruise.webp',
      },
    ],
    tips: [
      'Join small-group food, walking, or day tours in Sydney, Melbourne, or regional towns to meet others.',
      'Stay in social hostels or boutique B&Bs where hosts share local tips and often organise get-togethers.',
      'Learn a few Aussie phrases and say g’day — locals love a chat and will often point you to hidden spots.',
      'Look after yourself too—your needs matter as much as everyone else’s.',
      'Like a southern right whale, stay close to your people and choose calm bays to rest and reconnect.'
    ],
    trivia: [
      'Australians are among the world’s most outgoing travellers — and just as welcoming at home.',
      'Food and wine tours in the Barossa, Hunter Valley, and Margaret River are top-rated for meeting people.',
      'Sydney’s Bondi to Coogee walk is as much a social experience as a scenic one — everyone says hi.',
      'For some coastal Nations, southern right whales are kin, linked to ancestry and care.',
      'Southern right whale mothers stay with their calf for months in sheltered coastal bays.',
    ],
  },
  {
    riasecType: 'ENTERPRISING',
    title: 'The Opportunistic Adventurer',
    description:
      'You love premium experiences, unique stays, and curated itineraries with flair.',
    imageUrl: '/images/results/ENTERPRISING.png',
    shareImageUrl: '/images/share/opportunistic-adventurer.png',
    destinations: [
      {
        name: "2-Hour Surfing Lesson at Torquay | Melbourne",
        reason: "Learn to surf near Melbourne on a famous surf coast — great intro session with ocean vibes",
        url: "https://kkday.sjv.io/vDDZbv",
        imageUrl: '/images/destinations/torquay-surfing-lesson.webp',
      },
      {
        name: "Fishing & Beer Tasting Day Tour on the Bellarine Peninsula | Australia",
        reason: "A fun outdoors day combining hands-on fishing with relaxed local beer tasting",
        url: "https://kkday.sjv.io/aNNWYR",
        imageUrl: '/images/destinations/bellarine-fishing-beer-tasting.webp',
      },
      {
        name: "Wilsons Promontory Wilderness Tour | Melbourne",
        reason: "Big nature day: rugged coastline, scenic hikes, and one of Victoria’s most iconic national parks",
        url: "https://kkday.sjv.io/NGG6PV",
        imageUrl: '/images/destinations/wilsons-promontory-wilderness-tour.webp',
      },
      {
        name: "Marrickville Munch – Sydney Food Tour | Australia",
        reason: "Small-group food crawl through Marrickville — awesome if you like local flavours and hidden gems",
        url: "https://kkday.sjv.io/YVVyoP",
        imageUrl: '/images/destinations/marrickville-munch-food-tour.webp',
      },
      {
        name: "Vertical Tasting of Pokolbin Dry Red Shiraz (6 Vintages) + Cheese & Charcuterie Board",
        reason: "A premium wine tasting experience in the Hunter region — compare vintages with a proper pairing board",
        url: "https://kkday.sjv.io/MKKNjq",
        imageUrl: '/images/destinations/pokolbin-shiraz-vertical-tasting.jpeg',
      },
      {
        name: "Melbourne Connect",
        reason: "A hub for events, innovation, and community updates — handy for finding what’s on in Melbourne",
        url: "https://www.melbconnect.com.au/",
        imageUrl: '/images/destinations/melbourne-connect.jpeg',
      },
      {
        name: "Starward Distillery Tour & Whisky Tasting",
        reason: "Go behind the scenes at Starward, then taste three award-winning Australian whiskies.",
        url: "https://www.kkday.com/en-au/product/765352",
        imageUrl: '/images/destinations/starward-distillery-tour-whisky-tasting.webp',
      },
      {
        name: "Aqua Sculpt Floating Pilates at Park Hyatt Melbourne",
        reason: "Join a small luxury class for floating Pilates on the water at Park Hyatt Melbourne.",
        url: "https://www.kkday.com/en-au/product/927048",
        imageUrl: '/images/destinations/aqua-sculpt-floating-pilates-at-park-hyatt-melbourne.webp',
      },
    ],
    tips: [
      'Book luxury lodges (Qualia, Southern Ocean Lodge, Lizard Island) and VIP experiences well in advance.',
      'Use airport lounges and premium transfers to make long domestic flights feel seamless.',
      'Shoulder season (Apr–May, Sep–Oct) often has better rates and fewer crowds at top spots.',
      'Share control—invite input to avoid tension and keep things smooth.',
      'Like a dingo, travel with a small pack, share the plan, and hunt down the best local finds together.'
    ],
    trivia: [
      "Qualia on Hamilton Island is regularly named among the world's best luxury resorts.",
      "Australia has some of the most exclusive wilderness lodges, from the Kimberley to Tasmania.",
      "Wine regions like Barossa and Margaret River offer world-class cellar doors and fine dining.",
      'Many Aboriginal communities treat dingoes as kin and as a symbol of adaptability.',
      'Dingoes often hunt in packs, which helps them take larger prey such as kangaroos.',
    ],
  },
  {
    riasecType: 'CONVENTIONAL',
    title: 'The Planned Traveler',
    description:
      'You appreciate organized trips, efficient schedules, and reliable comforts.',
    imageUrl: '/images/types/CONVENTIONAL.png',
    shareImageUrl: '/images/share/planned-traveler.png',
    destinations: [
      {
        name: "Great Ocean Road, Penguin Parade & Free City 3-Day Tour from Melbourne | Victoria",
        reason: "A bundled 3-day plan that covers top Melbourne highlights plus Great Ocean Road and the Penguin Parade",
        url: "https://kkday.sjv.io/7XXJxg",
        imageUrl: '/images/destinations/great-ocean-road-penguin-parade-3-day.webp',
      },
      {
        name: "Melbourne Great Ocean Road 2-Day, 1-Night Tour (Chinese) | Little Red Riding Hood Lighthouse + Apollo Bay + Twelve Apostles",
        reason: "A 2D1N itinerary packed with Great Ocean Road landmarks, ideal if you want a guided Chinese-language tour",
        url: "https://kkday.sjv.io/qWW2NY",
        imageUrl: '/images/destinations/great-ocean-road-2-day-tour.webp',
      },
      {
        name: "Melbourne 4-Day Fun Tour | Australia",
        reason: "A convenient multi-day itinerary for seeing Melbourne’s must-dos without planning everything yourself",
        url: "https://kkday.sjv.io/xJJNb1",
        imageUrl: '/images/destinations/melbourne-4-day-fun-tour.webp',
      },
      {
        name: "Melbourne Goldfields and City Day Tour | Gold Rush Town + Melbourne City + Eureka Skydeck",
        reason: "A day tour mixing gold-rush history with city highlights, finishing with panoramic views from Eureka",
        url: "https://kkday.sjv.io/QYY6eo",
        imageUrl: '/images/destinations/melbourne-goldfields-city-day-tour.webp',
      },
      {
        name: "One-day Tour to Hunter Valley (Sydney) | 3 Wineries + Tasting + Lunch (Chinese Service)",
        reason: "Easy Hunter Valley day trip with guaranteed winery stops, tastings, and lunch included",
        url: "https://kkday.sjv.io/5kk7L2",
        imageUrl: '/images/destinations/hunter-valley-day-tour-sydney.webp',
      },
      {
        name: "Taronga Zoo with Sydney Harbour Sightseeing Return Cruise",
        reason: "Visit the stunning Taronga Zoo and its 4,000+ animals! Enjoy the QBE Free-Flight bird show, the Daily Seal Show.",
        url: "https://kkday.sjv.io/L00ZWa",
        imageUrl: '/images/destinations/taronga-zoo-harbour-cruise.webp',
      },
      {
        name: "Sydney Attractions Combo Pass",
        reason: "One pass for 2 to 4 top Sydney sights, including SEA LIFE, WILD LIFE, Tower Eye, and Madame Tussauds.",
        url: "https://www.kkday.com/en-au/product/19102-sydney-attractions-combo-pass-zoo-aquarium-tower-tussauds",
        imageUrl: '/images/destinations/sydney-attractions-combo-pass.webp',
      },
      {
        name: "Melbourne Zoo General Admission Ticket",
        reason: "A simple ticket for Melbourne Zoo, with koalas, elephants, and more than 320 animal species.",
        url: "https://www.kkday.com/en-au/product/19095-melbourne-zoo-ticket-victoria",
        imageUrl: '/images/destinations/melbourne-zoo-general-admission-ticket.webp',
      },
      {
        name: "Australian National Maritime Museum Ticket",
        reason: "A day ticket for Darling Harbour, with the Endeavour replica, HMAS Vampire, and HMAS Onslow.",
        url: "https://www.kkday.com/en-au/product/23325-australian-national-maritime-museum-ticket",
        imageUrl: '/images/destinations/australian-national-maritime-museum-ticket.webp',
      },
    ],
    tips: [
      'Build buffer time — domestic flights and long drives (e.g. Sydney–Melbourne) eat into the day.',
      'Keep all bookings in one itinerary app; add confirmation numbers and contact details for tours and accommodation.',
      'Carry printed or digital copies of ID, bookings, and travel insurance; mobile coverage can drop in regional areas.',
      'Leave buffer time—stick to the itinerary, but stay flexible when plans change.',
      'Like a wombat, keep a home base, mark your route, and return to rest before the next outing.'
    ],
    trivia: [
      "Sydney's Opal and Melbourne's myki make public transport straightforward and predictable in the cities.",
      "Australian long-distance trains (e.g. Indian Pacific, Ghan) run to a fixed schedule — plan around them.",
      "Driving on the left is the rule; speed limits are strictly enforced, especially in regional and outback areas.",
      'In many Aboriginal cultures, wombats are respected for wisdom, resourcefulness, and land ties.',
      'Wombats spend much of their lives in burrows and mark feeding grounds with cube-shaped scats.',

    ],
  },
];

const questions: Array<{
  text: string;
  backgroundImage: string;
  answers: Array<{ text: string; riasecType: RiasecType; imageUrl?: string }>;
}> = [
  {
    text: 'In the first day of your trip, a wombat sneaks into camp and steals your snack. What’s your reaction?',
    backgroundImage: '/images/backgrounds/question1-bg.webp',
    answers: [
      { text: 'Observe its eating habits', riasecType: 'INVESTIGATIVE' },
      { text: 'Check what food is left', riasecType: 'CONVENTIONAL' },
      { text: 'Chase it to get back', riasecType: 'REALISTIC' },
      { text: 'Plan how to guard food', riasecType: 'ENTERPRISING' },
      { text: 'Write a funny poem', riasecType: 'ARTISTIC' },
    ],
  },
  {
    text: 'At night by the campfire, sparks suddenly fly up into the dark sky. What do you do?',
    backgroundImage: '/images/backgrounds/question2-bg.webp',
    answers: [
      { text: 'Add more wood neatly', riasecType: 'CONVENTIONAL' },
      { text: 'Point it out to friends', riasecType: 'SOCIAL' },
      { text: 'Make a quick wish', riasecType: 'ENTERPRISING' },
      { text: 'Imagine it’s fireworks', riasecType: 'ARTISTIC' },
    ],
  },
  {
    text: 'After a long climb, you reach a mountain peak. What matters most to you in that moment?',
    backgroundImage: '/images/backgrounds/question3-bg.webp',
    answers: [
      { text: 'Enjoy the breathtaking view', riasecType: 'ARTISTIC' },
      { text: 'Celebrate as the leader', riasecType: 'ENTERPRISING' },
      { text: 'Share joy with friends', riasecType: 'SOCIAL' },
      { text: 'Feel the achievement', riasecType: 'REALISTIC' },
    ],
  },
  {
    text: 'A strong wind blows your hat straight into a muddy pond. What do you do?',
    backgroundImage: '/images/backgrounds/question4-bg.webp',
    answers: [
      { text: 'Ask friends for help', riasecType: 'SOCIAL' },
      { text: 'Study the water currents', riasecType: 'INVESTIGATIVE' },
      { text: 'Imagine a comedy scene', riasecType: 'ARTISTIC' },
      { text: 'Jump in to rescue', riasecType: 'REALISTIC' },
    ],
  },
  {
    text: 'Deep in the rainforest, you hear an unfamiliar sound echoing around you on a rainy day. What’s your reaction?',
    backgroundImage: '/images/backgrounds/question5-bg.webp',
    answers: [
      { text: 'Mark the location down', riasecType: 'CONVENTIONAL' },
      { text: 'Imagine it as music', riasecType: 'ARTISTIC' },
      { text: 'Lead the group closer', riasecType: 'ENTERPRISING' },
      { text: 'Track it down quickly', riasecType: 'REALISTIC' },
      { text: 'Analyse the sound carefully', riasecType: 'INVESTIGATIVE' },
    ],
  },
  {
    text: 'A rainbow appears after the rain during your trip. What\'s your first reaction?',
    backgroundImage: '/images/backgrounds/question6-bg.webp',
    answers: [
      { text: 'Think about light and water ', riasecType: 'INVESTIGATIVE', imageUrl: '/images/answers/q6-1.gif' },
      { text: 'Call others to take a group photo', riasecType: 'SOCIAL', imageUrl: '/images/answers/q6-2.gif' },
      { text: 'Capture it in art', riasecType: 'ARTISTIC', imageUrl: '/images/answers/q6-3.gif' },
      { text: 'Treat it as lucky', riasecType: 'ENTERPRISING', imageUrl: '/images/answers/q6-4.gif' },
    ],
  },
  {
    text: 'As the journey winds down, you find yourself under a clear sky full of stars. What do you do?',
    backgroundImage: '/images/backgrounds/question7-bg.webp',
    answers: [
      { text: 'Note constellations for memory ', riasecType: 'CONVENTIONAL' },
      { text: 'Announce dreams for the future ', riasecType: 'ENTERPRISING' },
      { text: 'Observe the night patterns ', riasecType: 'INVESTIGATIVE' },
      { text: 'Lie back and enjoy', riasecType: 'REALISTIC' },
    ],
  },
  {
    text: 'At the end of your trip, what makes you feel most fulfilled?',
    backgroundImage: '/images/backgrounds/question8-bg.webp',
    answers: [
      { text: 'Strong connections', riasecType: 'SOCIAL' },
      { text: 'Plans completed', riasecType: 'CONVENTIONAL' },
      { text: 'Knowledge gained ', riasecType: 'INVESTIGATIVE' },
      { text: 'Challenges completed', riasecType: 'REALISTIC' },
    ],
  },
  {
    text: 'If you could sum up your whole adventure in one word, what would it be?',
    backgroundImage: '/images/backgrounds/question9-bg.webp',
    answers: [
      {
        text: 'Friendship',
        riasecType: 'SOCIAL',
        imageUrl: '/images/answers/q9-1.png',
      },
      {
        text: 'Inspiration',
        riasecType: 'ARTISTIC',
        imageUrl: '/images/answers/q9-2.png',
      },
      {
        text: 'Completion',
        riasecType: 'CONVENTIONAL',
        imageUrl: '/images/answers/q9-3.png',
      },
      {
        text: 'Discovery',
        riasecType: 'INVESTIGATIVE',
        imageUrl: '/images/answers/q9-4.png',
      },
      {
        text: 'Victory',
        riasecType: 'ENTERPRISING',
        imageUrl: '/images/answers/q9-5.png',
      },
    ],
  },
  {
    text: 'What souvenir would you bring back from this trip?',
    backgroundImage: '/images/backgrounds/question10-bg.webp',
    answers: [
      { text: 'A group photo', riasecType: 'SOCIAL', imageUrl: '/images/answers/q10-1.gif' },
      { text: 'A creative keepsake', riasecType: 'ARTISTIC', imageUrl: '/images/answers/q10-2.gif' },
      { text: 'A neat journal', riasecType: 'CONVENTIONAL', imageUrl: '/images/answers/q10-3.gif' },
      { text: 'A rock or feather', riasecType: 'REALISTIC', imageUrl: '/images/answers/q10-4.gif' },
    ],
  },
];

async function main() {
  // Clean existing data
  await prisma.answer.deleteMany();
  await prisma.question.deleteMany();
  await prisma.travelerType.deleteMany();

  // Seed traveler types
  for (const t of travelerTypes) {
    await prisma.travelerType.create({
      data: {
        riasecType: t.riasecType,
        title: t.title,
        description: t.description,
        imageUrl: t.imageUrl,
        shareImageUrl: t.shareImageUrl,
        destinations: JSON.stringify(t.destinations),
        tips: JSON.stringify(t.tips),
        trivia: JSON.stringify(t.trivia),
      },
    });
  }

  // Seed questions with answers
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    await prisma.question.create({
      data: {
        text: q.text,
        order: i + 1,
        backgroundImage: q.backgroundImage || '',
        answers: {
          create: q.answers.map((a) => ({
            text: a.text,
            riasecType: a.riasecType,
            imageUrl: a.imageUrl || null,
          })),
        },
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('Seed completed.');
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
