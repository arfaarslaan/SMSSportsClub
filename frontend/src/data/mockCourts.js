// Static court data — used as fallback when the backend API is unavailable.
// When MongoDB is running, the API response takes precedence.

const MOCK_COURTS = [
  // ─── Baseball ──────────────────────────────────────────────────────────────
  {
    _id: 'mock-baseball-3',
    name: 'Junior League Field',
    sport: 'baseball',
    description:
      'A youth-sized baseball field with a rubber infield, padded outfield fence, and a covered dugout on each side. Designed for youth leagues and skill development programs aged 6–16.',
    price: 35,
    images: [
      'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=800&q=80',
      'https://images.unsplash.com/photo-1562077026-1f49da169b46?w=800&q=80',
    ],
    amenities: ['Padded Outfield Fence', 'Covered Dugouts', 'Concession Stand', 'Restrooms On-Site', 'Free Parking'],
    location: 'Youth Fields, East Campus',
    available: true,
  },

  // ─── Cricket ───────────────────────────────────────────────────────────────
  {
    _id: 'mock-cricket-1',
    name: 'Practice Cricket Pitch 1',
    sport: 'cricket',
    description:
      'A fully enclosed indoor cricket pitch with premium synthetic turf and climate control, ensuring year-round playability regardless of weather. Ideal for competitive matches and professional training sessions.',
    price: 60,
    images: [
      '/indoorCricket/indoorCricket8.jpeg',
      '/indoorCricket/indoorCricket9.jpeg',
    ],
    amenities: ['Indoor Synthetic Turf', 'Climate Control', 'Changing Rooms', 'Electronic Scoreboard', 'Practice Nets'],
    location: 'Indoor Sports Hall, West Campus',
    available: true,
  },
  {
    _id: 'mock-cricket-2',
    name: 'Practice Cricket Pitch 2',
    sport: 'cricket',
    description:
      'Dedicated indoor cricket training facility with automatic bowling machines, full batting nets, and video analysis. Perfect for skill development, solo practice, or team drills in a fully climate-controlled environment.',
    price: 60,
    images: [
      '/indoorCricket/indoorCricket10.jpg',
      '/indoorCricket/indoorCricket11.jpg',
    ],
    amenities: ['Indoor Pitch', 'Bowling Machines', 'Batting Nets', 'Video Analysis System', 'Coaching Available'],
    location: 'Indoor Training Centre, Building B',
    available: true,
  },
  {
    _id: 'mock-cricket-bowling',
    name: 'Bowling Lane',
    sport: 'cricket',
    description:
      'A dedicated indoor cricket bowling lane equipped with a full synthetic pitch and an automatic bowling machine. Ideal for batters looking to sharpen their technique or bowlers working on line and length — all in a private, climate-controlled lane.',
    price: 60,
    images: [
      '/indoorCricket/indoorCricket1.jpeg',
      '/indoorCricket/indoorCricket2.jpeg',
    ],
    amenities: ['Indoor Synthetic Pitch', 'Automatic Bowling Machine', 'Batting Nets', 'Climate Control', 'Private Lane'],
    location: 'Indoor Sports Arena, Bowling Lane',
    available: true,
  },
  {
    _id: 'mock-cricket-3',
    name: 'Practice Cricket Pitch 3',
    sport: 'cricket',
    description:
      'A high-energy indoor T20 cricket pitch with LED floodlights, and spectator seating. Perfect for team drills in a fully climate-controlled environment.',
    price: 60,
    images: [
      '/indoorCricket/indoorCricket3.jpeg',
      '/indoorCricket/indoorCricket4.jpeg',
    ],
    amenities: ['Indoor Arena', 'LED Floodlights', '360° Spectator Gallery', 'Electronic Scoreboard', 'Refreshment Kiosk'],
    location: 'Indoor Arena, North Campus',
    available: true,
  },
];

export default MOCK_COURTS;
