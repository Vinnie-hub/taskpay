/**
 * Hotel catalogue and country-code lookup used for flag icons.
 */
(function (TaskPay) {
  "use strict";

  TaskPay.data = TaskPay.data || {};

  /** Country name (last part of "City, Country") to flag file name. */
  TaskPay.data.countryFlags = {
  "Australia": "au",
  "Austria": "at",
  "Canada": "ca",
  "France": "fr",
  "Germany": "de",
  "Greece": "gr",
  "Ireland": "ie",
  "Italy": "it",
  "New Zealand": "nz",
  "Portugal": "pt",
  "Scotland": "gb-sct",
  "Singapore": "sg",
  "Spain": "es",
  "Switzerland": "ch",
  "UK": "gb",
  "UAE": "ae",
  "USA": "us"
};

  TaskPay.data.hotels = [
  {
    "id": "burj-al-arab",
    "name": "Burj Al Arab Jumeirah",
    "location": "Dubai, UAE",
    "image": "assets/images/hotels/stock/photo-1564501049412-61c2a3083791.jpg",
    "scene": "Hotel & pool",
    "description": "A landmark stay on Dubai’s coastline."
  },
  {
    "id": "the-savoy",
    "name": "The Savoy",
    "location": "London, UK",
    "image": "assets/images/hotels/stock/photo-1517248135467-4c7edcad34c4.jpg",
    "scene": "Restaurant interior",
    "description": "A storied hotel in the heart of London."
  },
  {
    "id": "plaza-new-york",
    "name": "The Plaza",
    "location": "New York, USA",
    "image": "assets/images/hotels/stock/photo-1578683010236-d716f9a3f461.jpg",
    "scene": "Guest suite",
    "description": "An iconic address beside Central Park."
  },
  {
    "id": "fairmont-banff",
    "name": "Fairmont Banff Springs",
    "location": "Banff, Canada",
    "image": "assets/images/hotels/stock/photo-1566073771259-6a8506099945.jpg",
    "scene": "Resort pool",
    "description": "A castle-like retreat in the Canadian Rockies."
  },
  {
    "id": "ritz-paris",
    "name": "Ritz Paris",
    "location": "Paris, France",
    "image": "assets/images/hotels/stock/photo-1414235077428-338989a2e8c0.jpg",
    "scene": "Fine dining",
    "description": "A grand Parisian hotel on Place Vendôme."
  },
  {
    "id": "marina-bay-sands",
    "name": "Marina Bay Sands",
    "location": "Singapore",
    "image": "assets/images/hotels/stock/photo-1590490360182-c33d57733427.jpg",
    "scene": "Guest room",
    "description": "A striking city stay above Marina Bay."
  },
  {
    "id": "four-seasons-downtown-nyc",
    "name": "Four Seasons Hotel New York Downtown",
    "location": "New York, USA",
    "image": "assets/images/hotels/stock/photo-1578683010236-d716f9a3f461.jpg",
    "scene": "Guest suite",
    "description": "A polished downtown retreat beside the city’s most storied neighborhoods."
  },
  {
    "id": "beverly-hills-hotel",
    "name": "The Beverly Hills Hotel",
    "location": "Beverly Hills, USA",
    "image": "assets/images/hotels/stock/photo-1517248135467-4c7edcad34c4.jpg",
    "scene": "Restaurant interior",
    "description": "An iconic pink-palace hideaway on Sunset Boulevard."
  },
  {
    "id": "ritz-carlton-central-park",
    "name": "The Ritz-Carlton New York, Central Park",
    "location": "New York, USA",
    "image": "assets/images/hotels/stock/photo-1566073771259-6a8506099945.jpg",
    "scene": "Resort pool",
    "description": "A refined address overlooking Central Park and Fifth Avenue."
  },
  {
    "id": "hotel-del-coronado",
    "name": "Hotel del Coronado",
    "location": "Coronado, USA",
    "image": "assets/images/hotels/stock/photo-1414235077428-338989a2e8c0.jpg",
    "scene": "Fine dining",
    "description": "A landmark Victorian resort on the Pacific shoreline."
  },
  {
    "id": "the-breakers-palm-beach",
    "name": "The Breakers Palm Beach",
    "location": "Palm Beach, USA",
    "image": "assets/images/hotels/stock/photo-1571896349842-33c89424de2d.jpg",
    "scene": "Hotel pool",
    "description": "A grand oceanfront resort with lush tropical gardens."
  },
  {
    "id": "peninsula-chicago",
    "name": "The Peninsula Chicago",
    "location": "Chicago, USA",
    "image": "assets/images/hotels/stock/photo-1590490360182-c33d57733427.jpg",
    "scene": "Guest room",
    "description": "Five-star comfort steps from the Magnificent Mile."
  },
  {
    "id": "post-ranch-inn",
    "name": "Post Ranch Inn",
    "location": "Big Sur, USA",
    "image": "assets/images/hotels/stock/photo-1552566626-52f8b828add9.jpg",
    "scene": "Restaurant interior",
    "description": "A secluded clifftop sanctuary framed by the Pacific and redwoods."
  },
  {
    "id": "amangiri",
    "name": "Amangiri",
    "location": "Canyon Point, USA",
    "image": "assets/images/hotels/stock/photo-1564501049412-61c2a3083791.jpg",
    "scene": "Hotel & pool",
    "description": "Sculptural desert architecture set in Utah’s red-rock country."
  },
  {
    "id": "langham-chicago",
    "name": "The Langham, Chicago",
    "location": "Chicago, USA",
    "image": "assets/images/hotels/stock/photo-1566665797739-1674de7a421a.jpg",
    "scene": "Guest room",
    "description": "A serene riverfront stay in a celebrated modernist tower."
  },
  {
    "id": "lodge-pebble-beach",
    "name": "The Lodge at Pebble Beach",
    "location": "Pebble Beach, USA",
    "image": "assets/images/hotels/stock/photo-1559339352-11d035aa65de.jpg",
    "scene": "Restaurant terrace",
    "description": "Coastal California hospitality beside the legendary golf links."
  },
  {
    "id": "rosewood-hotel-georgia",
    "name": "Rosewood Hotel Georgia",
    "location": "Vancouver, Canada",
    "image": "assets/images/hotels/stock/photo-1542314831-068cd1dbfeeb.jpg",
    "scene": "Hotel pool",
    "description": "A restored Vancouver classic with contemporary West Coast polish."
  },
  {
    "id": "chateau-lake-louise",
    "name": "Fairmont Chateau Lake Louise",
    "location": "Lake Louise, Canada",
    "image": "assets/images/hotels/stock/photo-1555396273-367ea4eb4db5.jpg",
    "scene": "Restaurant bar",
    "description": "A lakeside alpine landmark surrounded by the Canadian Rockies."
  },
  {
    "id": "chateau-frontenac",
    "name": "Fairmont Le Château Frontenac",
    "location": "Québec City, Canada",
    "image": "assets/images/hotels/stock/photo-1582719508461-905c673771fd.jpg",
    "scene": "Oceanfront pool",
    "description": "A turreted château overlooking Old Québec and the St. Lawrence."
  },
  {
    "id": "four-seasons-toronto",
    "name": "Four Seasons Hotel Toronto",
    "location": "Toronto, Canada",
    "image": "assets/images/hotels/stock/photo-1578683010236-d716f9a3f461.jpg",
    "scene": "Guest suite",
    "description": "A tranquil Yorkville base with expansive city views."
  },
  {
    "id": "claridges",
    "name": "Claridge’s",
    "location": "London, UK",
    "image": "assets/images/hotels/stock/photo-1517248135467-4c7edcad34c4.jpg",
    "scene": "Restaurant interior",
    "description": "Mayfair glamour with impeccable Art Deco details and service."
  },
  {
    "id": "the-connaught",
    "name": "The Connaught",
    "location": "London, UK",
    "image": "assets/images/hotels/stock/photo-1566073771259-6a8506099945.jpg",
    "scene": "Resort pool",
    "description": "Understated Mayfair luxury with a celebrated bar and spa."
  },
  {
    "id": "gleneagles",
    "name": "Gleneagles",
    "location": "Auchterarder, Scotland",
    "image": "assets/images/hotels/stock/photo-1414235077428-338989a2e8c0.jpg",
    "scene": "Fine dining",
    "description": "A grand Scottish country estate for golf, dining, and outdoor pursuits."
  },
  {
    "id": "the-balmoral",
    "name": "The Balmoral",
    "location": "Edinburgh, Scotland",
    "image": "assets/images/hotels/stock/photo-1571896349842-33c89424de2d.jpg",
    "scene": "Hotel pool",
    "description": "A landmark stay beneath Edinburgh Castle, at the heart of the city."
  },
  {
    "id": "the-dorchester",
    "name": "The Dorchester",
    "location": "London, UK",
    "image": "assets/images/hotels/stock/photo-1590490360182-c33d57733427.jpg",
    "scene": "Guest room",
    "description": "A legendary Park Lane hotel overlooking Hyde Park."
  },
  {
    "id": "le-bristol-paris",
    "name": "Le Bristol Paris",
    "location": "Paris, France",
    "image": "assets/images/hotels/stock/photo-1552566626-52f8b828add9.jpg",
    "scene": "Restaurant interior",
    "description": "A palace hotel on rue du Faubourg Saint-Honoré with a quiet courtyard."
  },
  {
    "id": "cheval-blanc-paris",
    "name": "Cheval Blanc Paris",
    "location": "Paris, France",
    "image": "assets/images/hotels/stock/photo-1564501049412-61c2a3083791.jpg",
    "scene": "Hotel & pool",
    "description": "Contemporary Parisian elegance overlooking the Seine."
  },
  {
    "id": "hotel-du-cap-eden-roc",
    "name": "Hotel du Cap-Eden-Roc",
    "location": "Antibes, France",
    "image": "assets/images/hotels/stock/photo-1566665797739-1674de7a421a.jpg",
    "scene": "Guest room",
    "description": "A Belle Époque Riviera retreat framed by pines and Mediterranean water."
  },
  {
    "id": "airelles-versailles",
    "name": "Airelles Château de Versailles, Le Grand Contrôle",
    "location": "Versailles, France",
    "image": "assets/images/hotels/stock/photo-1559339352-11d035aa65de.jpg",
    "scene": "Restaurant terrace",
    "description": "An intimate royal residence within the grounds of Versailles."
  },
  {
    "id": "four-seasons-megeve",
    "name": "Four Seasons Hotel Megève",
    "location": "Megève, France",
    "image": "assets/images/hotels/stock/photo-1542314831-068cd1dbfeeb.jpg",
    "scene": "Hotel pool",
    "description": "A contemporary mountain lodge with sweeping Alpine views."
  },
  {
    "id": "four-seasons-florence",
    "name": "Four Seasons Hotel Firenze",
    "location": "Florence, Italy",
    "image": "assets/images/hotels/stock/photo-1555396273-367ea4eb4db5.jpg",
    "scene": "Restaurant bar",
    "description": "Renaissance palazzo living amid a private historic garden."
  },
  {
    "id": "belmond-caruso",
    "name": "Caruso, A Belmond Hotel",
    "location": "Ravello, Italy",
    "image": "assets/images/hotels/stock/photo-1582719508461-905c673771fd.jpg",
    "scene": "Oceanfront pool",
    "description": "A restored palace perched high above the Amalfi Coast."
  },
  {
    "id": "hotel-hassler-roma",
    "name": "Hotel Hassler Roma",
    "location": "Rome, Italy",
    "image": "assets/images/hotels/stock/photo-1578683010236-d716f9a3f461.jpg",
    "scene": "Guest suite",
    "description": "A storied Spanish Steps address with rooftop views across Rome."
  },
  {
    "id": "grand-hotel-tremezzo",
    "name": "Grand Hotel Tremezzo",
    "location": "Lake Como, Italy",
    "image": "assets/images/hotels/stock/photo-1517248135467-4c7edcad34c4.jpg",
    "scene": "Restaurant interior",
    "description": "An Art Nouveau palace with gardens opening onto Lake Como."
  },
  {
    "id": "aman-venice",
    "name": "Aman Venice",
    "location": "Venice, Italy",
    "image": "assets/images/hotels/stock/photo-1566073771259-6a8506099945.jpg",
    "scene": "Resort pool",
    "description": "A private palazzo stay along the Grand Canal."
  },
  {
    "id": "hotel-arts-barcelona",
    "name": "Hotel Arts Barcelona",
    "location": "Barcelona, Spain",
    "image": "assets/images/hotels/stock/photo-1414235077428-338989a2e8c0.jpg",
    "scene": "Fine dining",
    "description": "A contemporary waterfront tower beside Barceloneta beach."
  },
  {
    "id": "marbella-club",
    "name": "Marbella Club Hotel",
    "location": "Marbella, Spain",
    "image": "assets/images/hotels/stock/photo-1571896349842-33c89424de2d.jpg",
    "scene": "Hotel pool",
    "description": "A low-key Mediterranean hideaway set in lush coastal gardens."
  },
  {
    "id": "mandarin-oriental-barcelona",
    "name": "Mandarin Oriental, Barcelona",
    "location": "Barcelona, Spain",
    "image": "assets/images/hotels/stock/photo-1590490360182-c33d57733427.jpg",
    "scene": "Guest room",
    "description": "A refined Passeig de Gràcia address with a rooftop pool."
  },
  {
    "id": "four-seasons-ritz-lisbon",
    "name": "Four Seasons Hotel Ritz Lisbon",
    "location": "Lisbon, Portugal",
    "image": "assets/images/hotels/stock/photo-1552566626-52f8b828add9.jpg",
    "scene": "Restaurant interior",
    "description": "A gracious hilltop retreat with views over the city and park."
  },
  {
    "id": "six-senses-douro",
    "name": "Six Senses Douro Valley",
    "location": "Lamego, Portugal",
    "image": "assets/images/hotels/stock/photo-1564501049412-61c2a3083791.jpg",
    "scene": "Hotel & pool",
    "description": "A restored manor set among the terraced vineyards of the Douro."
  },
  {
    "id": "belmond-reids-palace",
    "name": "Reid’s Palace, A Belmond Hotel",
    "location": "Funchal, Portugal",
    "image": "assets/images/hotels/stock/photo-1566665797739-1674de7a421a.jpg",
    "scene": "Guest room",
    "description": "A clifftop Madeira landmark with subtropical gardens and sea views."
  },
  {
    "id": "badrutts-palace",
    "name": "Badrutt’s Palace Hotel",
    "location": "St. Moritz, Switzerland",
    "image": "assets/images/hotels/stock/photo-1559339352-11d035aa65de.jpg",
    "scene": "Restaurant terrace",
    "description": "A grand Engadine palace overlooking Lake St. Moritz."
  },
  {
    "id": "burgenstock-resort",
    "name": "Bürgenstock Resort",
    "location": "Lake Lucerne, Switzerland",
    "image": "assets/images/hotels/stock/photo-1542314831-068cd1dbfeeb.jpg",
    "scene": "Hotel pool",
    "description": "A modern mountain resort with panoramic views across Lake Lucerne."
  },
  {
    "id": "gstaad-palace",
    "name": "Gstaad Palace",
    "location": "Gstaad, Switzerland",
    "image": "assets/images/hotels/stock/photo-1555396273-367ea4eb4db5.jpg",
    "scene": "Restaurant bar",
    "description": "A white-towered Alpine retreat above the village of Gstaad."
  },
  {
    "id": "hotel-grande-bretagne",
    "name": "Hotel Grande Bretagne",
    "location": "Athens, Greece",
    "image": "assets/images/hotels/stock/photo-1582719508461-905c673771fd.jpg",
    "scene": "Oceanfront pool",
    "description": "A neoclassical city landmark overlooking Syntagma Square."
  },
  {
    "id": "canaves-oia",
    "name": "Canaves Oia Suites",
    "location": "Santorini, Greece",
    "image": "assets/images/hotels/stock/photo-1578683010236-d716f9a3f461.jpg",
    "scene": "Guest suite",
    "description": "Whitewashed cave suites carved into Oia’s volcanic cliffs."
  },
  {
    "id": "costa-navarino",
    "name": "The Romanos, a Luxury Collection Resort",
    "location": "Costa Navarino, Greece",
    "image": "assets/images/hotels/stock/photo-1517248135467-4c7edcad34c4.jpg",
    "scene": "Restaurant interior",
    "description": "A low-rise seaside resort among olive groves on the Peloponnese."
  },
  {
    "id": "adlon-kempinski",
    "name": "Hotel Adlon Kempinski Berlin",
    "location": "Berlin, Germany",
    "image": "assets/images/hotels/stock/photo-1566073771259-6a8506099945.jpg",
    "scene": "Resort pool",
    "description": "A storied address on Pariser Platz beside the Brandenburg Gate."
  },
  {
    "id": "bayerischer-hof",
    "name": "Hotel Bayerischer Hof",
    "location": "Munich, Germany",
    "image": "assets/images/hotels/stock/photo-1414235077428-338989a2e8c0.jpg",
    "scene": "Fine dining",
    "description": "A Munich grand hotel known for its rooftop terraces and restaurants."
  },
  {
    "id": "adare-manor",
    "name": "Adare Manor",
    "location": "Adare, Ireland",
    "image": "assets/images/hotels/stock/photo-1571896349842-33c89424de2d.jpg",
    "scene": "Hotel pool",
    "description": "A neo-Gothic manor set in a sweeping Irish country estate."
  },
  {
    "id": "shelbourne-dublin",
    "name": "The Shelbourne, Autograph Collection",
    "location": "Dublin, Ireland",
    "image": "assets/images/hotels/stock/photo-1590490360182-c33d57733427.jpg",
    "scene": "Guest room",
    "description": "A landmark hotel on St. Stephen’s Green in central Dublin."
  },
  {
    "id": "hotel-sacher-vienna",
    "name": "Hotel Sacher Wien",
    "location": "Vienna, Austria",
    "image": "assets/images/hotels/stock/photo-1552566626-52f8b828add9.jpg",
    "scene": "Restaurant interior",
    "description": "A classic Viennese hotel opposite the State Opera."
  },
  {
    "id": "rosewood-vienna",
    "name": "Rosewood Vienna",
    "location": "Vienna, Austria",
    "image": "assets/images/hotels/stock/photo-1564501049412-61c2a3083791.jpg",
    "scene": "Hotel & pool",
    "description": "Contemporary luxury within a restored historic building on Petersplatz."
  },
  {
    "id": "crown-towers-melbourne",
    "name": "Crown Towers Melbourne",
    "location": "Melbourne, Australia",
    "image": "assets/images/hotels/stock/photo-1566665797739-1674de7a421a.jpg",
    "scene": "Guest room",
    "description": "A polished riverside hotel with expansive suites and a tranquil pool."
  },
  {
    "id": "park-hyatt-sydney",
    "name": "Park Hyatt Sydney",
    "location": "Sydney, Australia",
    "image": "assets/images/hotels/stock/photo-1559339352-11d035aa65de.jpg",
    "scene": "Restaurant terrace",
    "description": "A waterfront retreat with close-up views of the Opera House."
  },
  {
    "id": "rosewood-cape-kidnappers",
    "name": "Rosewood Cape Kidnappers",
    "location": "Hawke’s Bay, New Zealand",
    "image": "assets/images/hotels/stock/photo-1542314831-068cd1dbfeeb.jpg",
    "scene": "Hotel pool",
    "description": "A secluded lodge above the Pacific on a dramatic coastal headland."
  },
  {
    "id": "ritz-carlton-half-moon-bay",
    "name": "The Ritz-Carlton, Half Moon Bay",
    "location": "Half Moon Bay, USA",
    "image": "assets/images/hotels/ritz-half-moon-bay.webp",
    "scene": "Ocean-view suite",
    "description": "A cliffside retreat with Pacific views, elegant rooms, and a celebrated coastal spa."
  },
  {
    "id": "four-seasons-maui",
    "name": "Four Seasons Resort Maui at Wailea",
    "location": "Wailea, USA",
    "image": "assets/images/hotels/four-seasons-maui.webp",
    "scene": "Infinity pool",
    "description": "A beachfront escape with generous suites, tropical gardens, and oceanfront pools."
  },
  {
    "id": "peninsula-beverly-hills",
    "name": "The Peninsula Beverly Hills",
    "location": "Beverly Hills, USA",
    "image": "assets/images/hotels/peninsula-beverly-hills.webp",
    "scene": "Guest suite",
    "description": "A polished Beverly Hills residence with private terraces, a rooftop pool, and attentive service."
  },
  {
    "id": "st-regis-new-york",
    "name": "The St. Regis New York",
    "location": "New York, USA",
    "image": "assets/images/hotels/st-regis-new-york.webp",
    "scene": "Hotel restaurant",
    "description": "A classic Manhattan address with grand suites and elegant dining in Midtown."
  },
  {
    "id": "fairmont-pacific-rim",
    "name": "Fairmont Pacific Rim",
    "location": "Vancouver, Canada",
    "image": "assets/images/hotels/fairmont-pacific-rim.webp",
    "scene": "Rooftop pool",
    "description": "A contemporary harborfront stay with a rooftop pool, acclaimed dining, and mountain views."
  },
  {
    "id": "ritz-carlton-toronto",
    "name": "The Ritz-Carlton, Toronto",
    "location": "Toronto, Canada",
    "image": "assets/images/hotels/ritz-carlton-toronto.webp",
    "scene": "Guest room",
    "description": "A central city retreat with spacious rooms, a tranquil spa, and indoor swimming pool."
  },
  {
    "id": "mandarin-oriental-hyde-park",
    "name": "Mandarin Oriental Hyde Park, London",
    "location": "London, UK",
    "image": "assets/images/hotels/mandarin-oriental-hyde-park.webp",
    "scene": "Fine dining",
    "description": "A refined Hyde Park address pairing thoughtful suites with polished destination dining."
  },
  {
    "id": "lanesborough",
    "name": "The Lanesborough",
    "location": "London, UK",
    "image": "assets/images/hotels/lanesborough.webp",
    "scene": "Four-poster suite",
    "description": "An intimate Belgravia residence with richly appointed rooms and a serene spa."
  },
  {
    "id": "hotel-de-crillon",
    "name": "Hôtel de Crillon, A Rosewood Hotel",
    "location": "Paris, France",
    "image": "assets/images/hotels/hotel-de-crillon.webp",
    "scene": "Parisian dining salon",
    "description": "A restored Place de la Concorde palace with elegant suites and celebrated dining."
  },
  {
    "id": "le-meurice",
    "name": "Le Meurice",
    "location": "Paris, France",
    "image": "assets/images/hotels/le-meurice.webp",
    "scene": "Guest suite",
    "description": "A storied Paris address with gracious rooms, fine French dining, and Tuileries views."
  },
  {
    "id": "bulgari-hotel-roma",
    "name": "Bulgari Hotel Roma",
    "location": "Rome, Italy",
    "image": "assets/images/hotels/bulgari-hotel-roma.webp",
    "scene": "Courtyard pool",
    "description": "A contemporary Roman palazzo with a tranquil pool, spa, and rooftop dining."
  },
  {
    "id": "hotel-santa-caterina",
    "name": "Hotel Santa Caterina",
    "location": "Amalfi, Italy",
    "image": "assets/images/hotels/santa-caterina.webp",
    "scene": "Cliffside pool",
    "description": "A coastal hideaway with terraced rooms, sea views, a private beach, and saltwater pool."
  },
  {
    "id": "rosewood-castiglion-del-bosco",
    "name": "Rosewood Castiglion del Bosco",
    "location": "Montalcino, Italy",
    "image": "assets/images/hotels/rosewood-castiglion-del-bosco.webp",
    "scene": "Tuscan suite",
    "description": "A historic estate with vineyard views, gracious suites, swimming pools, and Tuscan dining."
  },
  {
    "id": "hotel-alfonso-xiii",
    "name": "Hotel Alfonso XIII",
    "location": "Seville, Spain",
    "image": "assets/images/hotels/hotel-alfonso-xiii.webp",
    "scene": "Courtyard restaurant",
    "description": "A landmark Andalusian palace with a Moorish courtyard, seasonal pool, and Spanish cuisine."
  },
  {
    "id": "la-residencia",
    "name": "La Residencia, A Belmond Hotel",
    "location": "Deià, Spain",
    "image": "assets/images/hotels/la-residencia.webp",
    "scene": "Hillside pool",
    "description": "An art-filled hillside retreat with Mediterranean pools and garden dining."
  },
  {
    "id": "lapa-palace",
    "name": "Olissippo Lapa Palace",
    "location": "Lisbon, Portugal",
    "image": "assets/images/hotels/lapa-palace.webp",
    "scene": "Palace suite",
    "description": "A restored Lisbon palace with leafy gardens, generous rooms, and an outdoor pool."
  },
  {
    "id": "dolder-grand",
    "name": "The Dolder Grand",
    "location": "Zurich, Switzerland",
    "image": "assets/images/hotels/dolder-grand.webp",
    "scene": "Lake-view restaurant",
    "description": "A hillside grand hotel with expansive spa pools, lake views, and destination restaurants."
  },
  {
    "id": "one-only-aesthesis",
    "name": "One&Only Aesthesis",
    "location": "Glyfada, Greece",
    "image": "assets/images/hotels/one-only-aesthesis.webp",
    "scene": "Beachfront pool",
    "description": "A coastal Athens retreat with serene rooms, Aegean-facing pools, and Greek-inspired dining."
  },
  {
    "id": "hotel-sacher-salzburg",
    "name": "Hotel Sacher Salzburg",
    "location": "Salzburg, Austria",
    "image": "assets/images/hotels/hotel-sacher-salzburg.webp",
    "scene": "Guest suite",
    "description": "A historic riverside stay with richly finished rooms, a spa, and Austrian dining."
  },
  {
    "id": "qualia",
    "name": "qualia",
    "location": "Hamilton Island, Australia",
    "image": "assets/images/hotels/qualia.webp",
    "scene": "Private plunge pool",
    "description": "A private island retreat with ocean-facing pavilions, plunge pools, and fine dining."
  }
];
})((window.TaskPay = window.TaskPay || {}));
