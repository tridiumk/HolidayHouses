// Shared "Things to do" list — shown on every property page.
// Edit this one file and all three guides update.
//
// Each item: { name, text, link (optional), tag (optional) }

const THINGS_TO_DO = [
  {
    category: "Beaches & outdoors",
    items: [
      {
        name: "Surfers Paradise Beach",
        text: "A short walk away. Always swim between the red and yellow flags — the surf can be strong and rips are common.",
        tag: "Walk",
      },
      {
        name: "Broadwater Parklands, Southport",
        text: "Calm-water swimming, shady picnic spots, big playground and a great walk along the water. Easy by G:link tram.",
        tag: "Family",
      },
      {
        name: "Burleigh Head National Park",
        text: "Coastal rainforest walk around the headland with ocean views — keep an eye out for whales in winter. Grab lunch at Burleigh afterwards.",
        tag: "~20 min drive",
      },
      {
        name: "Hinterland day trip — Springbrook or Tamborine Mountain",
        text: "Waterfalls, rainforest walks, lookouts and wineries. Springbrook's Natural Bridge glow-worms are magic after dark.",
        tag: "~1 hr drive",
      },
    ],
  },
  {
    category: "Attractions & theme parks",
    items: [
      {
        name: "SkyPoint Observation Deck",
        text: "Level 77 of Q1 — the best view of the coast, right in Surfers.",
        link: "https://www.skypoint.com.au/",
        tag: "Walk",
      },
      {
        name: "Theme parks",
        text: "Sea World, Warner Bros. Movie World, Wet'n'Wild, Dreamworld and WhiteWater World are all within about 30 minutes. Book online for cheaper tickets.",
        tag: "Drive",
      },
      {
        name: "Currumbin Wildlife Sanctuary",
        text: "Cuddle a koala, feed the lorikeets and meet native wildlife.",
        link: "https://currumbinsanctuary.com.au/",
        tag: "~30 min drive",
      },
      {
        name: "HOTA (Home of the Arts)",
        text: "Gallery, outdoor stage and parklands by the lake. Check what's on during your stay.",
        link: "https://hota.com.au/",
        tag: "Short drive",
      },
    ],
  },
  {
    category: "Eat, drink & shop",
    items: [
      {
        name: "Surfers Paradise Beachfront Markets",
        text: "Evening markets on the Esplanade with food, crafts and local makers — check the markets' website for this week's nights and times.",
        tag: "Walk",
      },
      {
        name: "Cavill Avenue",
        text: "The heart of Surfers — cafés, bars, restaurants and souvenir shopping.",
        tag: "Walk",
      },
      {
        name: "Our favourite breakfast spots",
        text: `<ul>
          <li><strong>Main Beach:</strong> Hard Coffee, Hot Shots, Le Jardin (if you like crêpes)</li>
          <li><strong>Broadbeach:</strong> Elk, Le Café Gourmand</li>
          <li><strong>Mermaid Beach:</strong> Alchemist, Bam Bam, Sunny Boy</li>
          <li><strong>Nobby Beach:</strong> The Oxley / BSKT, Common Supply (coffee only)</li>
        </ul>`,
      },
      {
        name: "Our favourite lunch & dinner spots",
        text: '<span class="todo">TODO: coming soon</span>',
      },
      {
        name: "Pacific Fair",
        text: "The Gold Coast's biggest shopping centre, in Broadbeach — easy on the G:link tram.",
        tag: "Tram",
      },
    ],
  },
  {
    category: "Getting around",
    items: [
      {
        name: "G:link light rail (tram)",
        text: "Runs along the coast from Broadbeach to Helensvale (for trains to Brisbane and the theme parks). Tap on and off with a credit/debit card or go card.",
        link: "https://translink.com.au/",
      },
      {
        name: "Rideshare & taxis",
        text: "Uber, DiDi and local taxis are readily available around Surfers.",
      },
      {
        name: "Gold Coast Airport (OOL)",
        text: "About 30 minutes' drive south in Coolangatta.",
      },
    ],
  },
];

(function render() {
  const mount = document.getElementById("things-to-do-list");
  if (!mount) return;
  mount.innerHTML = THINGS_TO_DO.map(
    (group) => `
      <h3 class="subhead">${group.category}</h3>
      ${group.items
        .map(
          (item) => `
        <div class="card">
          <h3>${item.name}${item.tag ? ` <span class="tag">${item.tag}</span>` : ""}</h3>
          <div>${item.text}</div>
          ${item.link ? `<p><a href="${item.link}" target="_blank" rel="noopener">Website ↗</a></p>` : ""}
        </div>`
        )
        .join("")}`
  ).join("");
})();
