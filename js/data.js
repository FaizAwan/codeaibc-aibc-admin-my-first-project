// ===== Demo video data =====
// Replace the "youtubeId" values with real YouTube video IDs you have
// checked and approved for children (the part after ?v= in the URL).
const VIDEOS = [
  {
    id: 1,
    title: "Count to Ten with Friends",
    description: "Learn numbers from 1 to 10 with bright colors and a catchy song.",
    category: "Learning",
    duration: "4:20",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🔢",
    color: "#ffe3e3",
    age: "3-6"
  },
  {
    id: 2,
    title: "Animal Sounds Farm",
    description: "Meet the cow, the duck and the pig and hear what they say.",
    category: "Animals",
    duration: "3:05",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🐮",
    color: "#e3ffe8",
    age: "2-5"
  },
  {
    id: 3,
    title: "Rocket Trip to the Moon",
    description: "Blast off with a space crew and discover the planets.",
    category: "Science",
    duration: "6:45",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🚀",
    color: "#e3f0ff",
    age: "5-9"
  },
  {
    id: 4,
    title: "Dance Party Band",
    description: "Stomp, clap and sing along with a happy kids band.",
    category: "Music",
    duration: "3:30",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🎵",
    color: "#f3e3ff",
    age: "3-8"
  },
  {
    id: 5,
    title: "Draw a Rainbow Dragon",
    description: "Follow along step by step and draw your own colorful dragon.",
    category: "Art",
    duration: "5:12",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🎨",
    color: "#fff3d6",
    age: "4-8"
  },
  {
    id: 6,
    title: "The Brave Little Turtle",
    description: "A short bedtime story about courage and kindness.",
    category: "Stories",
    duration: "7:00",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🐢",
    color: "#dff7f1",
    age: "3-7"
  },
  {
    id: 7,
    title: "Alphabet Adventure",
    description: "Find A to Z hidden in a jungle adventure.",
    category: "Learning",
    duration: "5:50",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🔤",
    color: "#ffe9f2",
    age: "3-6"
  },
  {
    id: 8,
    title: "Why Is the Sky Blue?",
    description: "Simple science experiments that explain everyday wonders.",
    category: "Science",
    duration: "4:40",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🌈",
    color: "#e6f7ff",
    age: "6-10"
  },
  {
    id: 9,
    title: "Sing the ABC Song",
    description: "A cheerful alphabet song with dancing letters.",
    category: "Music",
    duration: "2:50",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🎤",
    color: "#fff0e0",
    age: "2-5"
  },
  {
    id: 10,
    title: "Ocean Friends Under the Sea",
    description: "Dive into the ocean and meet fish, whales and turtles.",
    category: "Animals",
    duration: "6:20",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🐠",
    color: "#e0f4ff",
    age: "4-9"
  },
  {
    id: 11,
    title: "Paper Airplane Lab",
    description: "Fold, test and race paper planes in a fun science lab.",
    category: "Science",
    duration: "5:05",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "✈️",
    color: "#eef2ff",
    age: "6-10"
  },
  {
    id: 12,
    title: "Finger Painting Fun",
    description: "Mix colors with your fingers and make art you can keep.",
    category: "Art",
    duration: "4:15",
    youtubeId: "dQw4w9WgXcQ",
    emoji: "🖌️",
    color: "#fdeff9",
    age: "3-6"
  }
];

const CATEGORIES = [
  { name: "Learning", icon: "📘", color: "#ff5a5f" },
  { name: "Animals", icon: "🦁", color: "#5bc96d" },
  { name: "Science", icon: "🔬", color: "#3ec1d3" },
  { name: "Music", icon: "🎶", color: "#8e6cef" },
  { name: "Art", icon: "🎨", color: "#ffb400" },
  { name: "Stories", icon: "📖", color: "#ff7eb6" }
];