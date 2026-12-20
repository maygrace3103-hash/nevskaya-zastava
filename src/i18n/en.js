/* Интерфейсный словарь EN (PRD 10.6: топонимы транслитерацией,
   цены в ₽ с допустимым «RUB», даты однозначного формата). */

export const en = {
  meta: {
    home: {
      title: "Nevskaya Zastava Museum — history you can open",
      description:
        "A museum in a wooden house of 1894 at 23 Novo-Alexandrovskaya Street. Tactile objects, archive catalogue, tours and programs. Tue–Sun 11:00–19:00.",
    },
    visitors: {
      title: "Visiting Rules and Accessible Museum — Nevskaya Zastava Museum",
      description:
        "Visiting rules and the accessible museum: admission, cloakroom, children, photography, tactile models, Braille, “Talking City”.",
    },
    programs: {
      title: "Tours and Programs — Nevskaya Zastava Museum",
      description:
        "The guided tour, eight walking routes, children's and school programs, events, booking.",
    },
    history: {
      title: "Museum history — Nevskaya Zastava Museum",
      description: "The history of the Nevskaya Zastava Museum will appear here soon.",
    },
    notFound: {
      title: "Page not found — Nevskaya Zastava Museum",
      description: "This page does not exist on the Nevskaya Zastava museum site.",
    },
  },

  a11y: {
    skip: "Skip to content",
    toggle: "For low vision",
    title: "Low vision mode settings",
    fontSize: "Font size",
    fontNormal: "Normal",
    fontLarge: "Large",
    fontXLarge: "Extra large",
    contrast: "Contrast",
    contrastNormal: "Normal",
    contrastBw: "Black on white",
    contrastWb: "White on black",
    noAnim: "Disable decorative animations",
    close: "Close settings",
  },

  nav: {
    menu: "Menu",
    close: "Close menu",
    buy: "Buy a ticket",
    soon: "soon",
    items: [
      {
        name: "For visitors",
        to: "/visitors",
        children: [
          { name: "Hours, tickets and directions", to: "/#visit" },
          { name: "Tours and programs", to: "/programs" },
          { name: "Visiting rules and accessible museum", to: "/visitors" },
        ],
      },
      {
        name: "Museum",
        to: "/#about",
        children: [
          { name: "About the museum and mission", to: "/#about" },
          { name: "Museum history", soon: true },
          { name: "Exposition and tactile objects", soon: true },
          { name: "Collection, team and documents", soon: true },
        ],
      },
      {
        name: "Exhibitions and events",
        to: "/#afisha",
        children: [
          { name: "Events and schedule", to: "/#afisha" },
          { name: "Exhibitions (current / planned / archive)", soon: true },
        ],
      },
      {
        name: "Museum online",
        to: "/",
        children: [
          { name: "Media and walks (videos, lectures, online tours)", soon: true },
          { name: "Read (articles, books, special projects)", soon: true },
          { name: "Quizzes", soon: true },
        ],
      },
      {
        name: "Other sites",
        to: "/",
        children: [
          { name: "Slepushkin's House", status: "under reconstruction", to: "https://yandex.ru/maps/?text=Постоялый двор Слепушкина Санкт-Петербург Славянская 1" },
          { name: "Chernov's Dacha", status: "closed", to: "https://yandex.ru/maps/?text=Дача Чернова Октябрьская набережная 72 Санкт-Петербург" },
        ],
      },
    ],
  },

  footer: {
    contacts: "Contacts",
    address: "23 Novo-Alexandrovskaya St. (Proletarskaya metro)",
    office: "107a Obukhovskoy Oborony Ave. (Yelizarovskaya metro)",
    phoneWork: "+7\u00A0(812)\u00A0362\u201118\u201110 — working hours, tours, tickets",
    phoneAdmin: "+7 (812) 412-00-57 — administrative questions",
    email: "nevzastavamuseum@yandex.ru",
    socials: "Social media",
    addresses: "Addresses",
    contact: "Contact & booking",
    reviews: "Reviews on Yandex Maps",
    copyright: "© SPb GBUK “Museum „Nevskaya Zastava“”, 2026",
  },

  home: {
    hero: {
      title: "Events",
      facts: "Tue–Sun 11:00–19:00 · Proletarskaya metro · 23 Novo-Alexandrovskaya",
      ticketLabel: "Entrance ticket",
      ticketHours: "Tue–Sun 11:00–19:00",
      photoCaption: "Wooden house of 1894 · 23 Novo-Alexandrovskaya",
      slider: {
        prev: "Back",
        next: "Forward",
        counter: "Slide {i} of {n}",
        region: "Hero events slider",
        ctaDetail: "More about the event",
        kidsDates: "From December 8 to late January",
        kidsDesc: "45 minutes; a group of 15–30 children, split into 2 parts.",
        tabs: {
          event: { name: "A Fur Coat, a Tree, 2 Tables", date: "Dec 19–27" },
          lecture: { name: "Lecture on outskirts markets", date: "Dec 17, 18:30" },
          kids: { name: "How to Assemble a New Year", date: "from Dec 8" },
        },
        kickers: {
          event: "Main event",
          lecture: "Nearest lecture",
          kids: "For children and schools",
        },
        kidsTitle: "New Year interactive program “How to Assemble a New Year”",
      },
    },
    museum: {
      title: ["About the museum"],
      missionLabel: "Mission",
      mission:
        "We are rediscovering the Nevsky district — as a place with its own character, where people want to live, work and spend their weekends. It is important for us to help residents feel connected to the history of their district and to be a platform for a lively conversation about its past, present and future.",
      photoAlt: "The wooden building of the Nevskaya Zastava museum at 23 Novo-Alexandrovskaya",
      windowsTitle: "Museum values",
      windowsLead: "Press a card to learn what matters to us",
      ctaPrograms: "All tours and programs",
    },
    visit: {
      title: ["Plan your visit"],
      lead: "Tickets, working hours and an easy route to the museum",
      priceLabel: "Entrance ticket",
      priceFull: "350 RUB",
      priceFullLabel: "full",
      priceDiscount: "200 RUB",
      priceDiscountLabel: "discounted (schoolchildren, students, pensioners)",
      ctaBuy: "Buy a ticket",
      ctaVisitors: "More about discounts and rules →",
      hoursTitle: "Working hours",
      hoursRows: [
        ["Tuesday — Sunday", "11:00–19:00"],
        ["Monday", "closed"],
      ],
      toursLabel: "Guided tours",
      tours: "Tue–Fri 17:00, Sat–Sun 15:00 — no booking",
      routeTitle: "How to get there",
      address: "Saint Petersburg, 23 Novo-Alexandrovskaya St.",
      metro: "Proletarskaya metro — 7–10 minutes on foot",
      transport: "Ground transport: buses No. 11, 53, 97, 115A; trams No. 24, 27",
      ctaRoute: "Build a route in Yandex Maps",
      mapTitle: "The Nevskaya Zastava museum on the map",
    },
  },

  visitors: {
    h1: "Visiting rules and accessible museum",
    lead: "Admission, cloakroom, children, photography, tactile models and visitor assistance",
    ctaBuy: "Buy a ticket",
    visitLink: "See opening hours, tickets and directions →",
    rules: {
      title: "Visiting rules",
      cards: [
        { label: "Admission and cloakroom", text: "Come with a ticket; leave outerwear in the cloakroom, and place bulky bags and backpacks larger than 30×20×15 cm in the storage box." },
        { label: "Children and accompaniment", text: "Children up to and including 13 years old are admitted accompanied by parents or other guardians; visitors aged 14–18 may enter on their own if the exhibition has no age restrictions." },
        { label: "Photography", text: "Check the photography rules in the galleries with museum staff by phone +7\u00A0(812)\u00A0362\u201118\u201110." },
        { label: "Originals and barriers", text: "Original exhibits, display cases and interior details must not be touched, moved or otherwise affected; do not go behind barriers." },
        { label: "Tactile objects", text: "You can touch what is made for it: the tactile model of the wooden house with lighting (it rotates around its axis, one facade is removed — the inner structures can be touched) and maps with magnets. They carry labels in Braille." },
        { label: "In the exhibition space", text: "In the exhibition space it is forbidden to eat and drink, smoke, use mobile communication during the tour, make noise, be in dirty or special clothing, or come with animals, weapons, tools, sports equipment, explosive or toxic substances." },
      ],
      warning: "Please do not confuse tactile objects with originals: the former are made for touching, the latter — for preservation.",
    },
    accessibility: {
      title: "Accessible museum",
      blocks: {
        environment: {
          kicker: "Ground floor · Braille · “Talking City”",
          title: "Tactile environment and navigation",
          points: [
            { label: "Ground floor and formats", text: "For visitors with limited mobility the ground floor is accessible: the permanent “House on Novo-Alexandrovskaya” exposition and exhibitions in the entrance area. The second floor is not yet accessible for visitors with limited mobility; alternative formats — off-site lectures, summer walking tours and online materials." },
            { label: "“Talking City” system", text: "The facade carries equipment of the “Talking City” system: with a special device or the “Talking City” mobile app, a visitor can find the entrance and receive an audio and vibration signal; the administrator is notified of the call. Information about working hours and approaches to the museum is available in the app." },
            { label: "Braille information plaque", text: "By the entrance there is a 300×400 mm information plaque with the name, schedule and contacts in Braille." },
            { label: "Tactile models and maps", text: "Tactile exhibits: the wooden house model with lighting, the 1917 map of Petrograd with magnetic areas, the volumetric map of block 128; labels in Braille." },
          ],
        },
        support: {
          kicker: "Staff assistance · social story",
          title: "Assistance and preparing for your visit",
          points: [
            { label: "Staff call and assistance", text: "Before the toilet entrance there is a tactile mnemonic scheme; inside — a staff call button duplicated in Braille." },
            { label: "Social story for visitors with ASD", text: "A social story for visitors with autism spectrum disorder (developed with support from the “Anton is here nearby” center) will help you prepare for your visit in advance — you can request it from the museum administrator." },
          ],
        },
      },
    },
  },

  programs: {
    h1: "Tours and programs",
    lead: "The guided tour of the exposition, eight walking routes and museum programs for children and schoolchildren",
    ctaBuy: "Buy a ticket",
    ctaPhone: "Book by phone",
    more: "Details",
    less: "Collapse",
    card: {
      open: "Open program",
      back: "Flip back",
    },
    modal: {
      close: "Close",
      details: "About the program",
      group: "Group",
      meetingPoint: "Meeting point",
      season: "Season",
    },
    phoneNote: (phone) => `Check by phone ${phone}`,
    seasonOff: "Season: May–September; the routes are not running now",
    filters: {
      label: "Programs filter",
      all: "All programs",
      museum: "In the museum",
      walking: "Walking routes",
      kids: "For children and schools",
    },
    toBooking: "How to book",
    overview: {
      title: "Guided tour of the exposition",
      coversLabel: "What the tour covers",
      programLabel: "Tour program ({n} sections)",
      params: {
        age: "Age",
        duration: "Duration",
        schedule: "Shared group",
        individual: "Private tour",
        price: "Price",
        booking: "Booking",
        format: "Format",
      },
    },
    walking: {
      title: "Walking routes",
    },
    kids: {
      title: "Children's and school programs",
    },
    booking: {
      title: "How to book",
      ctaPhone: "Book: +7 (812) 362-18-10",
    },
  },

  history: {
    badge: "Section coming soon",
    title: "Museum history",
    text: "The museum's history will appear here soon",
    ctaHome: "To the main page",
  },

  notFound: {
    stamp: "Page not found",
    title: ["This page is not", "on the map"],
    text: "The route is not laid out: the page does not exist or has moved. Check the address or return to known routes.",
    ctaHome: "To the main page",
    ctaPrograms: "Tours and programs",
  },

  common: {
    source: "Source",
    price: "Price",
    season: "Season",
    from: "from",
  },
};

export default en;
