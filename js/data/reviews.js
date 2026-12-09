/**
 * Review content (hard-coded from real data) and the helpers that build per-item review lists.
 */
(function (TaskPay) {
  "use strict";

  var data = (TaskPay.data = TaskPay.data || {});

  /** One hand-written "best community review" per app. */
  var appHighlights = {
  "whatsapp": {
    "author": "Maya R.",
    "rating": 5,
    "text": "Reliable even on weak connections. Group chats and voice notes just work, and end-to-end encryption gives me peace of mind."
  },
  "google": {
    "author": "Daniel K.",
    "rating": 5,
    "text": "Search is still the fastest way to find answers, and Docs and Drive sync make switching between devices effortless."
  },
  "instagram": {
    "author": "Priya S.",
    "rating": 4,
    "text": "Great for sharing photos and Reels with close friends. Close Friends stories and collab posts keep it personal."
  },
  "facebook": {
    "author": "Tom H.",
    "rating": 4,
    "text": "Still the easiest way to stay in touch with family and join local community groups and event pages."
  },
  "telegram": {
    "author": "Aisha N.",
    "rating": 5,
    "text": "Fast, clean, and great for large groups and channels. Cloud sync across devices is seamless."
  },
  "x": {
    "author": "Lucas M.",
    "rating": 4,
    "text": "Best place for real-time news and expert conversations. Lists and Spaces help cut through the noise."
  },
  "tiktok": {
    "author": "Sofia L.",
    "rating": 4,
    "text": "The For You feed finds niche creators quickly, and the short-form video tools make it easy to make your own clips."
  },
  "youtube": {
    "author": "Ben T.",
    "rating": 5,
    "text": "Tutorials on almost any topic and a huge library of music and videos. Picture-in-picture makes multitasking easy."
  },
  "gmail": {
    "author": "Chloe W.",
    "rating": 5,
    "text": "Powerful search, smart filters, and spam protection that actually works. Works well with Calendar and Meet."
  },
  "google-maps": {
    "author": "Omar F.",
    "rating": 5,
    "text": "Live traffic and transit times are accurate. Offline maps saved my trip when I had no signal."
  },
  "chrome": {
    "author": "Grace P.",
    "rating": 4,
    "text": "Fast, syncs bookmarks across devices, and the built-in password manager is convenient. Extensions are plentiful."
  },
  "spotify": {
    "author": "Ethan J.",
    "rating": 5,
    "text": "Discover Weekly keeps finding songs I love. Offline downloads and playlist sharing are excellent."
  },
  "netflix": {
    "author": "Rina K.",
    "rating": 4,
    "text": "Solid catalog and smooth streaming on every device. Profiles keep recommendations tidy for the whole household."
  },
  "snapchat": {
    "author": "Mia D.",
    "rating": 4,
    "text": "Quick photo replies with friends and fun lenses. Streaks are a great way to keep conversations going."
  },
  "linkedin": {
    "author": "Victor O.",
    "rating": 5,
    "text": "Useful for job hunting and staying connected with colleagues. Company pages and recruiter messages are very helpful."
  },
  "reddit": {
    "author": "Hannah B.",
    "rating": 4,
    "text": "Niche communities for almost any hobby, with answers from people who have actually done the thing."
  },
  "discord": {
    "author": "Kai Z.",
    "rating": 5,
    "text": "Voice channels stay stable during long gaming sessions, and servers make it easy to organize communities."
  },
  "messenger": {
    "author": "Nadia A.",
    "rating": 4,
    "text": "Simple video calls with family abroad and easy group chats. It works well alongside Facebook."
  },
  "pinterest": {
    "author": "Eva R.",
    "rating": 5,
    "text": "Perfect for planning projects, home decor, and recipes. Boards keep all my inspiration organized."
  },
  "zoom": {
    "author": "Marcus E.",
    "rating": 4,
    "text": "Reliable video calls with clear audio and easy screen sharing. Breakout rooms work well for team workshops."
  },
  "microsoft-teams": {
    "author": "Jonas W.",
    "rating": 4,
    "text": "Good for team chat and file sharing inside Microsoft 365. Channels keep projects tidy."
  },
  "outlook": {
    "author": "Sara G.",
    "rating": 4,
    "text": "Calendar and email in one place, with reliable scheduling across work and personal accounts."
  },
  "uber": {
    "author": "Samuel I.",
    "rating": 5,
    "text": "Quick pickups, upfront pricing, and clear driver details make getting around stress-free."
  },
  "canva": {
    "author": "Lena M.",
    "rating": 5,
    "text": "Templates make it easy to design posts and presentations in minutes, even without design experience."
  },
  "chatgpt": {
    "author": "Diego V.",
    "rating": 5,
    "text": "Excellent for drafting, brainstorming, and explaining hard topics step by step. Very useful every day."
  },
  "amazon": {
    "author": "Zara H.",
    "rating": 4,
    "text": "Huge selection with reliable delivery and easy returns. Price tracking helps me buy at the right time."
  },
  "onedrive": {
    "author": "Peter N.",
    "rating": 4,
    "text": "Files sync well across Windows and phone, and Personal Vault adds extra protection for sensitive documents."
  },
  "dropbox": {
    "author": "Ivy C.",
    "rating": 4,
    "text": "Simple file sharing and version history saved a project more than once. Syncing is fast and dependable."
  },
  "google-drive": {
    "author": "Felix S.",
    "rating": 5,
    "text": "Collaborating on documents with my team is seamless, and search even finds text inside scanned files."
  },
  "google-meet": {
    "author": "Amara O.",
    "rating": 4,
    "text": "Joining calls from the browser is easy, captions are helpful, and video quality is consistently good."
  },
  "signal": {
    "author": "Robin L.",
    "rating": 5,
    "text": "Strong privacy by default and a clean design. It is my go-to for sensitive conversations."
  },
  "airbnb": {
    "author": "Yuki T.",
    "rating": 5,
    "text": "Found a great stay with clear photos and honest reviews. Messaging hosts directly made planning easy."
  },
  "perplexity": {
    "author": "Carlos P.",
    "rating": 5,
    "text": "Answers come with cited sources, which makes research faster and much easier to verify."
  },
  "claude": {
    "author": "Hana S.",
    "rating": 5,
    "text": "Careful, thoughtful writing help and clear code explanations. It handles long documents very well."
  },
  "notion": {
    "author": "Olivia M.",
    "rating": 5,
    "text": "Docs, databases, and task boards in one workspace. Templates make setting up projects quick."
  },
  "slack": {
    "author": "Rafael D.",
    "rating": 4,
    "text": "Channels keep team conversations organized, and integrations with other tools save a lot of switching."
  },
  "figma": {
    "author": "Mei X.",
    "rating": 5,
    "text": "Real-time collaboration on design files is smooth. Components and prototyping make handoff easy."
  },
  "paypal": {
    "author": "Gabriel S.",
    "rating": 4,
    "text": "Sending money to friends and paying online is quick, and buyer protection gives confidence on new sites."
  },
  "duolingo": {
    "author": "Amelia F.",
    "rating": 5,
    "text": "Short daily lessons fit into busy schedules, and the streaks keep me motivated to practice."
  },
  "strava": {
    "author": "Noah R.",
    "rating": 5,
    "text": "Tracks runs and rides accurately, and segments with friends make training more fun."
  },
  "shopify": {
    "author": "Hugo B.",
    "rating": 4,
    "text": "Setting up a store is straightforward, with themes, payments, and inventory tools ready to go."
  },
  "apple-music": {
    "author": "Isla G.",
    "rating": 4,
    "text": "Huge library and great lossless audio. Lyrics and personalized mixes are a nice touch."
  },
  "waze": {
    "author": "Ravi K.",
    "rating": 5,
    "text": "Community-reported hazards and live rerouting have saved me time on my daily commute."
  },
  "cash-app": {
    "author": "Jade T.",
    "rating": 4,
    "text": "Sending money to friends is instant, and the card and direct deposit options are convenient."
  },
  "github": {
    "author": "Ahmed Y.",
    "rating": 5,
    "text": "Pull requests, code review, and Actions make collaborating on code smooth and reliable."
  }
};

  var reviewerNames = [
  "Sofia",
  "Maya",
  "Daniel",
  "Priya",
  "Tom",
  "Aisha",
  "Lucas",
  "Ben",
  "Chloe",
  "Omar",
  "Grace",
  "Ethan",
  "Rina",
  "Mia",
  "Victor",
  "Hannah",
  "Kai",
  "Nadia",
  "Eva",
  "Marcus",
  "Jonas",
  "Sara",
  "Samuel",
  "Lena",
  "Diego",
  "Zara",
  "Peter",
  "Ivy",
  "Felix",
  "Amara",
  "Robin",
  "Yuki",
  "Carlos",
  "Hana",
  "Olivia",
  "Rafael",
  "Mei",
  "Gabriel",
  "Amelia",
  "Noah",
  "Hugo",
  "Isla",
  "Ravi",
  "Jade",
  "Ahmed",
  "Leila",
  "Owen",
  "Nina",
  "Theo",
  "Freya",
  "Kenji"
];
  var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var appTemplates = [
  "I compared {name} with a few alternatives for a week, and it stood out for everyday reliability.",
  "The setup took under a minute, and {name} has worked smoothly ever since.",
  "Clear layout and sensible defaults mean I rarely need the help pages in {name}.",
  "Updates have made {name} noticeably faster over the last year.",
  "Notifications are easy to tune, so {name} never interrupts my day unless I want it to.",
  "Support answered my question about {name} within a day, which I did not expect.",
  "Works well on both phone and laptop, which is exactly what I need from {name}.",
  "Privacy controls in {name} are easy to find and easy to understand.",
  "I would recommend {name} to anyone who wants something straightforward and dependable."
];

  /** Hand-written reviews for the six featured hotels. */
  var featuredHotelReviews = {
  "burj-al-arab": [
    {
      "author": "Amira H.",
      "rating": 5,
      "text": "The sea-view suite was spectacular, and the check-in experience felt genuinely special from the moment we arrived."
    },
    {
      "author": "James L.",
      "rating": 5,
      "text": "Impeccable service throughout. The restaurant terrace at sunset is worth the visit even if you are not staying."
    },
    {
      "author": "Elena R.",
      "rating": 4,
      "text": "Beautiful interiors and attentive staff. Booking the spa early is a good idea, as slots fill up quickly."
    },
    {
      "author": "Kenji M.",
      "rating": 4,
      "text": "A memorable stay for a special occasion. Transfers from the airport were smooth and the views never got old."
    },
    {
      "author": "Nora B.",
      "rating": 5,
      "text": "Every detail was thought through, from the welcome drinks to the turndown service. Truly a landmark experience."
    }
  ],
  "the-savoy": [
    {
      "author": "Oliver P.",
      "rating": 5,
      "text": "Classic London elegance with modern comfort. The Thames-side location makes evening walks a pleasure."
    },
    {
      "author": "Sophie D.",
      "rating": 4,
      "text": "The afternoon tea was excellent and the staff remembered our names by the second day. Rooms are a little compact."
    },
    {
      "author": "Marco T.",
      "rating": 5,
      "text": "Historic character in every corridor, and the bar is one of the best in the city. Would happily return."
    },
    {
      "author": "Lily W.",
      "rating": 4,
      "text": "Great location for theatre nights. The concierge helped us secure last-minute tickets and dinner reservations."
    },
    {
      "author": "Hassan A.",
      "rating": 4,
      "text": "Quiet, polished, and very well run. The breakfast spread is generous and the beds are superb."
    }
  ],
  "plaza-new-york": [
    {
      "author": "Grace C.",
      "rating": 5,
      "text": "Stepping out onto Fifth Avenue with Central Park across the street is unforgettable. The lobby is stunning."
    },
    {
      "author": "Daniel F.",
      "rating": 4,
      "text": "Classic New York hospitality. Rooms are well appointed and the location makes it easy to explore the city on foot."
    },
    {
      "author": "Isabel V.",
      "rating": 5,
      "text": "Perfect for a romantic weekend. The Palm Court was a highlight and the staff made our anniversary feel special."
    },
    {
      "author": "Michael G.",
      "rating": 4,
      "text": "Expect a busy lobby, but the rooms are calm and comfortable. Good value for the location."
    },
    {
      "author": "Aiko S.",
      "rating": 5,
      "text": "Iconic and elegant. The team handled a late room change with grace and no fuss at all."
    }
  ],
  "fairmont-banff": [
    {
      "author": "Liam O.",
      "rating": 5,
      "text": "The castle setting against the Rockies is breathtaking. Hiking trails start right from the hotel grounds."
    },
    {
      "author": "Chloe N.",
      "rating": 5,
      "text": "Cozy fireplaces, stunning mountain views, and a warm welcome. Ideal after a day on the slopes."
    },
    {
      "author": "Pierre L.",
      "rating": 4,
      "text": "Rooms are charming and well kept. Book a guided wildlife tour through the front desk, it was a highlight."
    },
    {
      "author": "Hannah K.",
      "rating": 4,
      "text": "Lovely hotel with a great atmosphere in the lobby. Parking can be busy in peak season, so plan ahead."
    },
    {
      "author": "Ravi D.",
      "rating": 5,
      "text": "The Banff Gondola and nearby lakes are an easy trip from here. A wonderful base for a mountain holiday."
    }
  ],
  "ritz-paris": [
    {
      "author": "Camille B.",
      "rating": 5,
      "text": "Place Vendôme is magnificent and the hotel lives up to its name. Impeccable attention to detail everywhere."
    },
    {
      "author": "Henrik J.",
      "rating": 5,
      "text": "The Hemingway Bar was a delight. Staff are gracious, discreet, and seem to anticipate every request."
    },
    {
      "author": "Fatima Z.",
      "rating": 4,
      "text": "Beautiful rooms and an excellent spa. Dining is pricey but the quality justifies it for a special treat."
    },
    {
      "author": "Ben S.",
      "rating": 4,
      "text": "A true Parisian classic. Walking to the Tuileries and the Louvre from here is effortless."
    },
    {
      "author": "Yara M.",
      "rating": 5,
      "text": "Our anniversary stay was flawless. The team arranged champagne and flowers without us even asking."
    }
  ],
  "marina-bay-sands": [
    {
      "author": "Wei L.",
      "rating": 5,
      "text": "The infinity pool on the rooftop is unforgettable, with skyline views across Marina Bay in every direction."
    },
    {
      "author": "Sarah E.",
      "rating": 4,
      "text": "Great for families with a huge range of attractions on site. The hotel can feel busy, so book dining early."
    },
    {
      "author": "Tomas K.",
      "rating": 5,
      "text": "Rooms are modern and spacious, and the light show at night is spectacular from the bay promenade."
    },
    {
      "author": "Mei Ling C.",
      "rating": 4,
      "text": "Excellent connection to the MRT and the shopping mall. The sky park is worth the visit even for non-guests."
    },
    {
      "author": "Adrian P.",
      "rating": 5,
      "text": "A striking stay with superb service. The buffet was outstanding and the views made every morning special."
    }
  ]
};

  var hotelReviewers = [
  "Avery R.",
  "Jordan M.",
  "Taylor B.",
  "Morgan K.",
  "Casey L.",
  "Riley D.",
  "Cameron W.",
  "Sydney H.",
  "Jamie P.",
  "Quinn S."
];
  var hotelTemplates = [
  "The {scene} at {name} set the tone for a wonderful stay. Everything felt thoughtful, calm, and exceptionally comfortable.",
  "A memorable visit to {name}. The setting in {location} is beautiful, and the service was warm without feeling formal.",
  "Beautiful rooms, relaxed dining, and a real sense of place. {name} is worth the journey.",
  "The details stood out at {name}: quiet mornings, attentive service, and spaces that feel genuinely luxurious.",
  "From the grounds to the dining, {name} feels polished but welcoming. I would happily return."
];

  /**
   * Reviews for one app: the highlight first, then ten more built from templates.
   * Deterministic per app id so the same app always shows the same list.
   */
  data.getAppReviews = function (app) {
    var seed = Array.from(app.id).reduce(function (acc, ch) {
      return (31 * acc + ch.charCodeAt(0)) >>> 0;
    }, 7);
    var generated = appTemplates.map(function (text, i) {
      var name = reviewerNames[(seed + 5 * i) % reviewerNames.length];
      var initial = alphabet[(3 * seed + 7 * i) % alphabet.length];
      return {
        author: name + " " + initial + ".",
        rating: i % 3 === 0 ? 5 : 4,
        text: text.split("{name}").join(app.name)
      };
    });
    return [appHighlights[app.id]].concat(generated);
  };

  /** Reviews for one hotel (hand-written for featured stays, templated otherwise). */
  data.getHotelReviews = function (hotel) {
    if (featuredHotelReviews[hotel.id]) return featuredHotelReviews[hotel.id];
    var index = data.hotels.findIndex(function (h) {
      return h.id === hotel.id;
    });
    // The templated list is indexed within the non-featured hotels only.
    var offset = index - Object.keys(featuredHotelReviews).length;
    return hotelTemplates.map(function (template, i) {
      return {
        author: hotelReviewers[(3 * offset + i) % hotelReviewers.length],
        rating: i === 1 || i === 3 ? 4 : 5,
        text: template
          .split("{name}").join(hotel.name)
          .split("{location}").join(hotel.location)
          .split("{scene}").join(hotel.scene ? hotel.scene.toLowerCase() : "resort setting")
      };
    });
  };
})((window.TaskPay = window.TaskPay || {}));
