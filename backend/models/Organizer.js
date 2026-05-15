/**
 * Organizer Model
 * Represents an event organizer (tent house) with services, pricing, and ratings
 */
const mongoose = require('mongoose');

const organizerSchema = new mongoose.Schema(
  {
    // Organizer / tent house name
    name: {
      type: String,
      required: [true, 'Please provide organizer name'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    // Business description
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    // City or area
    location: {
      type: String,
      required: [true, 'Please provide location'],
      trim: true,
    },
    // Price range object with min and max values
    priceRange: {
      min: {
        type: Number,
        required: [true, 'Please provide minimum price'],
        min: [0, 'Price cannot be negative'],
      },
      max: {
        type: Number,
        required: [true, 'Please provide maximum price'],
        min: [0, 'Price cannot be negative'],
      },
    },
    // Array of services offered
    services: {
      type: [String],
      required: [true, 'Please provide at least one service'],
      validate: {
        validator: function (v) {
          return v && v.length > 0;
        },
        message: 'At least one service is required',
      },
    },
    // Array of image paths/URLs
    images: {
      type: [String],
      default: [],
    },
    // Contact information
    contact: {
      phone: {
        type: String,
        required: [true, 'Please provide a phone number'],
      },
      email: {
        type: String,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
      },
      website: {
        type: String,
      },
    },
    // Computed average rating (updated by Review hooks)
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    // Total number of reviews (updated by Review hooks)
    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Text index for search functionality on name and location
organizerSchema.index({ name: 'text', location: 'text' });

// Index for sorting by rating and price
organizerSchema.index({ averageRating: -1 });
organizerSchema.index({ 'priceRange.min': 1 });

/**
 * Virtual: formatted price range string
 */
organizerSchema.virtual('formattedPrice').get(function () {
  return `₹${this.priceRange.min.toLocaleString()} - ₹${this.priceRange.max.toLocaleString()}`;
});

module.exports = mongoose.model('Organizer', organizerSchema);
