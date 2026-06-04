const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Court = require('../models/Court');

dotenv.config();

const courts = [
  // ─── Cricket ────────────────────────────────────────────────────────────────
  {
    name: 'Practice Cricket Pitch 1',
    sport: 'cricket',
    description:
      'A fully enclosed indoor cricket pitch with premium synthetic turf and climate control, ensuring year-round playability regardless of weather. Ideal for professional training sessions and skill development.',
    price: 80,
    images: [
      '/indoorCricket/pitch/indoorCricketPitch1.png',
      '/indoorCricket/pitch/indoorCricketPitch1(2).png',
    ],
    amenities: ['Indoor Synthetic Turf', 'Climate Control', 'Changing Rooms', 'Electronic Scoreboard', 'Practice Nets'],
    location: 'Indoor Sports Arena, Lane 1',
  },
  {
    name: 'Practice Cricket Pitch 2',
    sport: 'cricket',
    description:
      'Dedicated indoor cricket training facility with full batting nets and cricket pitch. Perfect for skill development, solo practice, or team drills in a fully climate-controlled environment.',
    price: 80,
    images: [
      '/indoorCricket/pitch/indoorCricketPitch2.png',
      '/indoorCricket/pitch/indoorCricketPitch2(2).png',
    ],
    amenities: ['Indoor Pitch', 'Batting Nets', 'Coaching Available', 'Refreshment Kiosk', 'Changing Rooms'],
    location: 'Indoor Sports Arena, Lane 2',
  },
  {
    name: 'Practice Cricket Pitch 3',
    sport: 'cricket',
    description:
      'A high-energy indoor T20 cricket pitch, with batting nets and cricket pitch. Perfect for team drills in a fully climate-controlled environment. Perfect for skill development, solo practice, or team drills in a fully climate-controlled environment.',
    price: 80,
    images: [
      '/indoorCricket/pitch/indoorCricketPitch3(2).png',
      '/indoorCricket/pitch/indoorCricketPitch3.png',
    ],
    amenities: ['Indoor Arena', 'Batting Nets', 'Electronic Scoreboard', 'Refreshment Kiosk'],
    location: 'Indoor Sports Arena, Lane 3',
  },
  {
    name: 'Bowling Lane',
    sport: 'cricket',
    description:
      'A dedicated indoor cricket bowling lane equipped with a full synthetic pitch and an automatic bowling machine. Ideal for batters looking to sharpen their technique or bowlers working on line and length — all in a private, climate-controlled lane.',
    price: 60,
    images: [
      '/indoorCricket/pitch/bowlingMachine1.png',
      '/indoorCricket/pitch/bowlingMachine2.png',
    ],
    amenities: ['Indoor Synthetic Pitch', 'Automatic Bowling Machine', 'Batting Nets', 'Climate Control', 'Private Lane'],
    location: 'Indoor Sports Arena, Bowling Lane',
  },
  // ─── Baseball ────────────────────────────────────────────────────────────────
  {
    name: 'Baseball Practice Ground',
    sport: 'baseball',
    description:
      'A full-size baseball ground with a natural turf pitch, beautifully maintained outfield, and a pavilion with changing facilities. Meets international standards and is perfect for competitive matches.',
    price: 60,
    images: [
      '/baseball/baseball1.jpg',
      '/baseball/baseball2.jpg',
    ],
    amenities: ['Pavilion & Changing Rooms', 'Electronic Scoreboard', 'Practice Nets', 'Umpire Stand'],
    location: 'Indoor Sports Arena, Baseball Court',
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');

    await Court.deleteMany({});
    console.log('Cleared existing courts...');

    await Court.insertMany(courts);
    console.log(`✅ Seeded ${courts.length} courts successfully!`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDB();
