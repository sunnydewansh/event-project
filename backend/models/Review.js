/**
 * Review Model
 * Handles user reviews & ratings for organizers
 * Automatically recalculates organizer's average rating on save/remove
 */
const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    // Reference to the user who wrote the review
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    // Reference to the organizer being reviewed
    organizerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organizer',
      required: [true, 'Organizer ID is required'],
    },
    // Rating from 1 to 5
    rating: {
      type: Number,
      required: [true, 'Please provide a rating'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    // Optional review comment
    comment: {
      type: String,
      maxlength: [500, 'Comment cannot exceed 500 characters'],
    },
  },
  {
    timestamps: true,
  }
);

// Compound unique index: one review per user per organizer
reviewSchema.index({ userId: 1, organizerId: 1 }, { unique: true });

/**
 * Static method: Calculate and update organizer's average rating
 * Called after save and remove operations
 * @param {ObjectId} organizerId - The organizer to recalculate ratings for
 */
reviewSchema.statics.calcAverageRating = async function (organizerId) {
  const result = await this.aggregate([
    { $match: { organizerId: organizerId } },
    {
      $group: {
        _id: '$organizerId',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 },
      },
    },
  ]);

  try {
    if (result.length > 0) {
      await mongoose.model('Organizer').findByIdAndUpdate(organizerId, {
        averageRating: Math.round(result[0].averageRating * 10) / 10, // Round to 1 decimal
        totalReviews: result[0].totalReviews,
      });
    } else {
      // No reviews left — reset to defaults
      await mongoose.model('Organizer').findByIdAndUpdate(organizerId, {
        averageRating: 0,
        totalReviews: 0,
      });
    }
  } catch (err) {
    console.error('Error calculating average rating:', err);
  }
};

// Post-save hook: recalculate rating after a new review is saved
reviewSchema.post('save', function () {
  this.constructor.calcAverageRating(this.organizerId);
});

// Post-findOneAndDelete hook: recalculate rating after a review is deleted
reviewSchema.post('findOneAndDelete', function (doc) {
  if (doc) {
    doc.constructor.calcAverageRating(doc.organizerId);
  }
});

module.exports = mongoose.model('Review', reviewSchema);
