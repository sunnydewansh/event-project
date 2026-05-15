/**
 * Database Seed Script
 * Populates the database with sample organizers, a test user, and an admin user
 *
 * Usage: node seed.js
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Organizer = require('./models/Organizer');
const Review = require('./models/Review');

dotenv.config();

// ─── Sample Data ──────────────────────────────────────────────────────────────

const users = [
  {
    name: 'Admin User',
    email: 'admin@eventpro.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user1234',
    role: 'user',
  },
  {
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'user1234',
    role: 'user',
  },
];

const organizers = [
  {
    name: 'Royal Events & Decorations',
    description:
      'Premium event organizing services with over 15 years of experience. We specialize in grand weddings, corporate events, and social gatherings. Our team of 50+ professionals ensures every detail is perfect.',
    location: 'Mumbai',
    priceRange: { min: 50000, max: 500000 },
    services: [
      'Decoration',
      'Catering',
      'Lighting',
      'Seating',
      'Stage Setup',
      'Photography',
    ],
    images: [],
    contact: {
      phone: '+91 98765 43210',
      email: 'info@royalevents.com',
      website: 'https://royalevents.com',
    },
    averageRating: 4.5,
    totalReviews: 3,
  },
  {
    name: 'Grand Celebrations',
    description:
      'Affordable yet elegant event management solutions. From intimate gatherings to large-scale celebrations, we handle everything with passion and precision. Budget-friendly packages available.',
    location: 'Delhi',
    priceRange: { min: 25000, max: 300000 },
    services: [
      'Decoration',
      'Catering',
      'Lighting',
      'Seating',
      'Sound System',
    ],
    images: [],
    contact: {
      phone: '+91 98765 11111',
      email: 'info@grandcelebrations.com',
      website: 'https://grandcelebrations.com',
    },
    averageRating: 4.2,
    totalReviews: 5,
  },
  {
    name: 'Elegant Affairs',
    description:
      'Luxury event planning with a personal touch. We create unforgettable experiences for weddings, engagements, and milestone celebrations. Our signature floral arrangements are renowned across the city.',
    location: 'Bangalore',
    priceRange: { min: 75000, max: 800000 },
    services: [
      'Decoration',
      'Catering',
      'Lighting',
      'Floral Arrangements',
      'Photography',
      'Videography',
      'DJ & Music',
    ],
    images: [],
    contact: {
      phone: '+91 98765 22222',
      email: 'hello@elegantaffairs.in',
      website: 'https://elegantaffairs.in',
    },
    averageRating: 4.8,
    totalReviews: 8,
  },
  {
    name: 'Budget Tent House',
    description:
      'Quality event services at the most competitive prices. Perfect for community events, small weddings, and local celebrations. We believe great events don\'t need to break the bank.',
    location: 'Pune',
    priceRange: { min: 10000, max: 100000 },
    services: ['Decoration', 'Seating', 'Lighting', 'Tent Setup'],
    images: [],
    contact: {
      phone: '+91 98765 33333',
      email: 'contact@budgettenthouse.com',
    },
    averageRating: 3.9,
    totalReviews: 12,
  },
  {
    name: 'Dream Weddings Co.',
    description:
      'Specializing exclusively in wedding events. From venue selection to honeymoon planning, we cover every aspect of your dream wedding. Destination wedding packages available across India and abroad.',
    location: 'Jaipur',
    priceRange: { min: 100000, max: 1500000 },
    services: [
      'Decoration',
      'Catering',
      'Lighting',
      'Seating',
      'Stage Setup',
      'Photography',
      'Videography',
      'DJ & Music',
      'Fireworks',
      'Venue Booking',
    ],
    images: [],
    contact: {
      phone: '+91 98765 44444',
      email: 'weddings@dreamweddings.co',
      website: 'https://dreamweddings.co',
    },
    averageRating: 4.9,
    totalReviews: 20,
  },
  {
    name: 'StarLight Events',
    description:
      'Modern and trendy event management company. Known for innovative themes, LED installations, and Instagram-worthy setups. We make your event go viral!',
    location: 'Hyderabad',
    priceRange: { min: 40000, max: 400000 },
    services: [
      'Decoration',
      'Lighting',
      'LED Walls',
      'Sound System',
      'DJ & Music',
      'Photography',
      'Seating',
    ],
    images: [],
    contact: {
      phone: '+91 98765 55555',
      email: 'events@starlightevents.in',
      website: 'https://starlightevents.in',
    },
    averageRating: 4.3,
    totalReviews: 7,
  },
  {
    name: 'Heritage Celebrations',
    description:
      'Traditional event management with a royal touch. Specialists in traditional Indian ceremonies, religious events, and cultural celebrations. Authentic decor and cuisine guaranteed.',
    location: 'Udaipur',
    priceRange: { min: 60000, max: 600000 },
    services: [
      'Decoration',
      'Catering',
      'Lighting',
      'Traditional Music',
      'Mehendi Artists',
      'Pandit Services',
      'Seating',
    ],
    images: [],
    contact: {
      phone: '+91 98765 66666',
      email: 'info@heritagecelebrations.com',
      website: 'https://heritagecelebrations.com',
    },
    averageRating: 4.6,
    totalReviews: 15,
  },
  {
    name: 'Metro Events Hub',
    description:
      'One-stop solution for corporate events, product launches, and conferences. State-of-the-art AV equipment and professional event coordination. Trusted by 100+ companies.',
    location: 'Mumbai',
    priceRange: { min: 80000, max: 1000000 },
    services: [
      'Decoration',
      'Catering',
      'Lighting',
      'Sound System',
      'LED Walls',
      'Stage Setup',
      'Photography',
      'Videography',
      'Seating',
    ],
    images: [],
    contact: {
      phone: '+91 98765 77777',
      email: 'corporate@metroeventshub.com',
      website: 'https://metroeventshub.com',
    },
    averageRating: 4.4,
    totalReviews: 10,
  },
  {
    name: 'Green Garden Events',
    description:
      'Eco-friendly event management. We use sustainable materials, organic catering, and zero-waste practices. Beautiful outdoor and garden event setups with living plant decorations.',
    location: 'Chennai',
    priceRange: { min: 35000, max: 350000 },
    services: [
      'Eco Decoration',
      'Organic Catering',
      'Lighting',
      'Seating',
      'Garden Setup',
      'Photography',
    ],
    images: [],
    contact: {
      phone: '+91 98765 88888',
      email: 'green@gardenevents.in',
    },
    averageRating: 4.1,
    totalReviews: 6,
  },
  {
    name: 'Sapphire Tent House',
    description:
      'Family-run tent house with 25 years of legacy. Known for warm hospitality and personal attention to every client. We treat every event as our own family celebration.',
    location: 'Delhi',
    priceRange: { min: 20000, max: 200000 },
    services: [
      'Decoration',
      'Catering',
      'Lighting',
      'Seating',
      'Tent Setup',
      'Flower Decoration',
    ],
    images: [],
    contact: {
      phone: '+91 98765 99999',
      email: 'sapphire.tent@gmail.com',
    },
    averageRating: 4.7,
    totalReviews: 25,
  },
];

// ─── Seed Function ────────────────────────────────────────────────────────────

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Organizer.deleteMany({});
    await Review.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create users (password will be hashed by pre-save hook)
    const createdUsers = await User.create(users);
    console.log(`👤 Created ${createdUsers.length} users`);

    // Create organizers
    const createdOrganizers = await Organizer.create(organizers);
    console.log(`🏢 Created ${createdOrganizers.length} organizers`);

    // Create some sample reviews
    const sampleReviews = [
      {
        userId: createdUsers[1]._id,
        organizerId: createdOrganizers[0]._id,
        rating: 5,
        comment:
          'Absolutely amazing service! They made our wedding unforgettable. Highly recommend!',
      },
      {
        userId: createdUsers[2]._id,
        organizerId: createdOrganizers[0]._id,
        rating: 4,
        comment:
          'Great decorations and lighting. Catering was good but could be better.',
      },
      {
        userId: createdUsers[1]._id,
        organizerId: createdOrganizers[2]._id,
        rating: 5,
        comment:
          'The floral arrangements were breathtaking. Worth every penny!',
      },
      {
        userId: createdUsers[2]._id,
        organizerId: createdOrganizers[4]._id,
        rating: 5,
        comment:
          'Dream Weddings truly made our dream come true. Perfect in every way.',
      },
      {
        userId: createdUsers[1]._id,
        organizerId: createdOrganizers[3]._id,
        rating: 4,
        comment:
          'Great value for money. Setup was clean and professional.',
      },
    ];

    await Review.create(sampleReviews);
    console.log(`⭐ Created ${sampleReviews.length} sample reviews`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('   Admin: admin@eventpro.com / admin123');
    console.log('   User:  john@example.com / user1234');
    console.log('   User:  priya@example.com / user1234');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed Error:', error.message);
    process.exit(1);
  }
};

seedDB();
