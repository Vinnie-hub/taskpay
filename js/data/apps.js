/**
 * App catalogue: categories, apps and seed rating summaries.
 */
(function (TaskPay) {
  "use strict";

  TaskPay.data = TaskPay.data || {};

  TaskPay.data.categories = [
  "All apps",
  "Communication",
  "Social Media",
  "Productivity",
  "Entertainment",
  "Music & Audio",
  "Navigation & Travel",
  "Artificial Intelligence",
  "Business & Collaboration",
  "Design & Creativity",
  "Shopping & Commerce",
  "Finance",
  "Education",
  "Health & Fitness"
];

  TaskPay.data.apps = [
  {
    "id": "whatsapp",
    "name": "WhatsApp",
    "category": "Communication",
    "summary": "Simple, reliable private messaging.",
    "color": "25D366"
  },
  {
    "id": "google",
    "name": "Google",
    "category": "Productivity",
    "summary": "Search, explore, and get things done.",
    "color": "4285F4"
  },
  {
    "id": "instagram",
    "name": "Instagram",
    "category": "Social Media",
    "summary": "Share the moments that matter.",
    "color": "E4405F"
  },
  {
    "id": "facebook",
    "name": "Facebook",
    "category": "Social Media",
    "summary": "Connect with people and communities.",
    "color": "0866FF"
  },
  {
    "id": "telegram",
    "name": "Telegram",
    "category": "Communication",
    "summary": "Fast, secure messaging for everyone.",
    "color": "26A5E4"
  },
  {
    "id": "x",
    "name": "X",
    "category": "Social Media",
    "summary": "See what is happening in the world.",
    "color": "111111"
  },
  {
    "id": "tiktok",
    "name": "TikTok",
    "category": "Social Media",
    "summary": "Discover videos, creators, and ideas.",
    "color": "111111"
  },
  {
    "id": "youtube",
    "name": "YouTube",
    "category": "Entertainment",
    "summary": "Watch, learn, and share videos.",
    "color": "FF0033"
  },
  {
    "id": "gmail",
    "name": "Gmail",
    "category": "Communication",
    "summary": "Email that is intuitive and secure.",
    "color": "EA4335"
  },
  {
    "id": "google-maps",
    "name": "Google Maps",
    "category": "Navigation & Travel",
    "summary": "Find places and navigate with confidence.",
    "color": "34A853"
  },
  {
    "id": "chrome",
    "name": "Chrome",
    "category": "Productivity",
    "summary": "A fast browser built for how you use the web.",
    "color": "4285F4"
  },
  {
    "id": "spotify",
    "name": "Spotify",
    "category": "Music & Audio",
    "summary": "Music and podcasts for every moment.",
    "color": "1DB954"
  },
  {
    "id": "netflix",
    "name": "Netflix",
    "category": "Entertainment",
    "summary": "Shows, films, and stories you love.",
    "color": "E50914"
  },
  {
    "id": "snapchat",
    "name": "Snapchat",
    "category": "Social Media",
    "summary": "Share a little more of your day.",
    "color": "FFFC00"
  },
  {
    "id": "linkedin",
    "name": "LinkedIn",
    "category": "Business & Collaboration",
    "summary": "Build your professional community.",
    "color": "0A66C2",
    "logoFormat": "jpg"
  },
  {
    "id": "reddit",
    "name": "Reddit",
    "category": "Social Media",
    "summary": "Find your people and your interests.",
    "color": "FF4500"
  },
  {
    "id": "discord",
    "name": "Discord",
    "category": "Communication",
    "summary": "Talk, play, and build communities.",
    "color": "5865F2"
  },
  {
    "id": "messenger",
    "name": "Messenger",
    "category": "Communication",
    "summary": "Keep in touch with the people you love.",
    "color": "0866FF"
  },
  {
    "id": "pinterest",
    "name": "Pinterest",
    "category": "Design & Creativity",
    "summary": "Discover inspiration for your next idea.",
    "color": "BD081C"
  },
  {
    "id": "zoom",
    "name": "Zoom Workplace",
    "category": "Business & Collaboration",
    "summary": "Bring teams together from anywhere.",
    "color": "0B5CFF"
  },
  {
    "id": "microsoft-teams",
    "name": "Microsoft Teams",
    "category": "Business & Collaboration",
    "summary": "Chat, meet, and work together.",
    "color": "6264A7",
    "logoFormat": "jpg"
  },
  {
    "id": "outlook",
    "name": "Outlook",
    "category": "Productivity",
    "summary": "Email, calendar, and tasks in one place.",
    "color": "0078D4",
    "logoFormat": "jpg"
  },
  {
    "id": "uber",
    "name": "Uber",
    "category": "Navigation & Travel",
    "summary": "Go anywhere with a tap.",
    "color": "000000"
  },
  {
    "id": "canva",
    "name": "Canva",
    "category": "Design & Creativity",
    "summary": "Make beautiful designs with ease.",
    "color": "00C4CC",
    "logoFormat": "jpg"
  },
  {
    "id": "chatgpt",
    "name": "ChatGPT",
    "category": "Artificial Intelligence",
    "summary": "Get answers, explore ideas, and create.",
    "color": "111111",
    "logoFormat": "jpg"
  },
  {
    "id": "amazon",
    "name": "Amazon",
    "category": "Shopping & Commerce",
    "summary": "Shop a wide selection, delivered to you.",
    "color": "FF9900",
    "logoFormat": "jpg"
  },
  {
    "id": "onedrive",
    "name": "Microsoft OneDrive",
    "category": "Productivity",
    "summary": "Keep your files close and in sync.",
    "color": "0078D4",
    "logoFormat": "jpg"
  },
  {
    "id": "dropbox",
    "name": "Dropbox",
    "category": "Productivity",
    "summary": "Store, share, and access your files.",
    "color": "0061FF"
  },
  {
    "id": "google-drive",
    "name": "Google Drive",
    "category": "Productivity",
    "summary": "Keep all your files in one place.",
    "color": "34A853"
  },
  {
    "id": "google-meet",
    "name": "Google Meet",
    "category": "Business & Collaboration",
    "summary": "Video meetings made simple.",
    "color": "00897B"
  },
  {
    "id": "signal",
    "name": "Signal",
    "category": "Communication",
    "summary": "Private messaging, made simple.",
    "color": "3A76F0"
  },
  {
    "id": "airbnb",
    "name": "Airbnb",
    "category": "Navigation & Travel",
    "summary": "Find stays and experiences around the world.",
    "color": "FF5A5F"
  },
  {
    "id": "perplexity",
    "name": "Perplexity",
    "category": "Artificial Intelligence",
    "summary": "Explore answers with sources included.",
    "color": "20808D"
  },
  {
    "id": "claude",
    "name": "Claude",
    "category": "Artificial Intelligence",
    "summary": "Think, write, and build with an AI partner.",
    "color": "D97757"
  },
  {
    "id": "notion",
    "name": "Notion",
    "category": "Productivity",
    "summary": "Notes, docs, and projects in one workspace.",
    "color": "111111"
  },
  {
    "id": "slack",
    "name": "Slack",
    "category": "Business & Collaboration",
    "summary": "Bring people and tools together at work.",
    "color": "4A154B",
    "logoFormat": "jpg"
  },
  {
    "id": "figma",
    "name": "Figma",
    "category": "Design & Creativity",
    "summary": "Design and collaborate in one place.",
    "color": "F24E1E"
  },
  {
    "id": "paypal",
    "name": "PayPal",
    "category": "Finance",
    "summary": "Send and receive money securely.",
    "color": "003087"
  },
  {
    "id": "duolingo",
    "name": "Duolingo",
    "category": "Education",
    "summary": "Make learning a language fun.",
    "color": "58CC02"
  },
  {
    "id": "strava",
    "name": "Strava",
    "category": "Health & Fitness",
    "summary": "Track your activities and connect with athletes.",
    "color": "FC4C02"
  },
  {
    "id": "shopify",
    "name": "Shopify",
    "category": "Shopping & Commerce",
    "summary": "Start, run, and grow your business.",
    "color": "7AB55C"
  },
  {
    "id": "apple-music",
    "name": "Apple Music",
    "category": "Music & Audio",
    "summary": "Listen to your favorite songs and artists.",
    "color": "FA243C"
  },
  {
    "id": "waze",
    "name": "Waze",
    "category": "Navigation & Travel",
    "summary": "Get live traffic and road updates.",
    "color": "33CCFF"
  },
  {
    "id": "cash-app",
    "name": "Cash App",
    "category": "Finance",
    "summary": "A simple way to send and receive money.",
    "color": "00D632"
  },
  {
    "id": "github",
    "name": "GitHub",
    "category": "Productivity",
    "summary": "Build and share software together.",
    "color": "181717"
  }
];

  /** Starting rating totals per app id (count + average). */
  TaskPay.data.seedSummaries = {
  "notion": {
    "count": 3,
    "average": 5
  },
  "shopify": {
    "count": 8,
    "average": 5
  },
  "youtube": {
    "count": 91,
    "average": 4.9011
  },
  "uber": {
    "count": 22,
    "average": 5
  },
  "strava": {
    "count": 1,
    "average": 5
  },
  "signal": {
    "count": 1,
    "average": 5
  },
  "spotify": {
    "count": 28,
    "average": 4.8214
  },
  "telegram": {
    "count": 50,
    "average": 4.96
  },
  "instagram": {
    "count": 367,
    "average": 4.9455
  },
  "canva": {
    "count": 9,
    "average": 5
  },
  "outlook": {
    "count": 3,
    "average": 5
  },
  "zoom": {
    "count": 4,
    "average": 4.75
  },
  "netflix": {
    "count": 28,
    "average": 4.8929
  },
  "microsoft-teams": {
    "count": 1,
    "average": 5
  },
  "google-drive": {
    "count": 2,
    "average": 5
  },
  "github": {
    "count": 7,
    "average": 5
  },
  "apple-music": {
    "count": 2,
    "average": 5
  },
  "google-meet": {
    "count": 3,
    "average": 5
  },
  "perplexity": {
    "count": 1,
    "average": 5
  },
  "tiktok": {
    "count": 293,
    "average": 4.9693
  },
  "dropbox": {
    "count": 5,
    "average": 4.4
  },
  "airbnb": {
    "count": 2,
    "average": 5
  },
  "pinterest": {
    "count": 18,
    "average": 4.9444
  },
  "amazon": {
    "count": 6,
    "average": 5
  },
  "google-maps": {
    "count": 15,
    "average": 5
  },
  "reddit": {
    "count": 3,
    "average": 5
  },
  "google": {
    "count": 101,
    "average": 4.9604
  },
  "facebook": {
    "count": 54,
    "average": 4.8889
  },
  "linkedin": {
    "count": 8,
    "average": 5
  },
  "chrome": {
    "count": 17,
    "average": 4.8824
  },
  "waze": {
    "count": 3,
    "average": 5
  },
  "snapchat": {
    "count": 12,
    "average": 5
  },
  "cash-app": {
    "count": 6,
    "average": 5
  },
  "duolingo": {
    "count": 7,
    "average": 4.5714
  },
  "claude": {
    "count": 11,
    "average": 4.9091
  },
  "whatsapp": {
    "count": 1068,
    "average": 4.927
  },
  "discord": {
    "count": 5,
    "average": 5
  },
  "x": {
    "count": 33,
    "average": 4.9394
  },
  "slack": {
    "count": 1,
    "average": 5
  },
  "messenger": {
    "count": 9,
    "average": 5
  },
  "paypal": {
    "count": 11,
    "average": 4.8182
  },
  "chatgpt": {
    "count": 19,
    "average": 4.9474
  },
  "gmail": {
    "count": 24,
    "average": 4.9583
  }
};
})((window.TaskPay = window.TaskPay || {}));
