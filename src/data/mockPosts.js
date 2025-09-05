// simple mock data
const MOCK_POSTS = [
  {
    id: "p1",
    user: { name: "Aarav Sharma", avatar: "https://i.pravatar.cc/80?img=15" },
    image: "https://picsum.photos/seed/sunrise/900/1200",
    caption: "Golden hour vibes ✨ #sunrise #peace",
    likes: 128,
    comments: [
      { id: "p1-c1", text: "So serene!", ts: Date.now() - 1000 * 60 * 15 },
      { id: "p1-c2", text: "Love this place.", ts: Date.now() - 1000 * 60 * 60 }
    ]
  },
  {
    id: "p2",
    user: { name: "Meera Iyer", avatar: "https://i.pravatar.cc/80?img=32" },
    image: "https://picsum.photos/seed/coffee/900/1200",
    caption: "Startup fuel ☕️ #caffeine",
    likes: 76,
    comments: [
      { id: "p2-c1", text: "Need one right now!", ts: Date.now() - 1000 * 60 * 5 }
    ]
  },
  {
    id: "p3",
    user: { name: "Kabir Khan", avatar: "https://i.pravatar.cc/80?img=25" },
    image: "https://picsum.photos/seed/beach/900/1200",
    caption: "Weekend reset 🌊",
    likes: 201,
    comments: []
  }
];

export default MOCK_POSTS;
