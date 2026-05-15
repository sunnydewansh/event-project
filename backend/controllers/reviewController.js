/**
 * Review Controller
 * CRUD operations for organizer reviews
 */
const Review = require('../models/Review');
const Organizer = require('../models/Organizer');

/**
 * @desc    Get all reviews for a specific organizer
 * @route   GET /api/reviews/organizer/:organizerId
 * @access  Public
 */
const getReviewsByOrganizer = async (req, res, next) => {
  try {
    const { organizerId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [reviews, total] = await Promise.all([
      Review.find({ organizerId })
        .populate('userId', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Review.countDocuments({ organizerId }),
    ]);

    res.json({
      success: true,
      data: reviews,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new review
 * @route   POST /api/reviews
 * @access  Private (logged-in users)
 */
const createReview = async (req, res, next) => {
  try {
    const { organizerId, rating, comment } = req.body;

    // Check that organizer exists
    const organizer = await Organizer.findById(organizerId);
    if (!organizer) {
      res.status(404);
      throw new Error('Organizer not found');
    }

    // Check if user already reviewed this organizer
    const existingReview = await Review.findOne({
      userId: req.user._id,
      organizerId,
    });
    if (existingReview) {
      res.status(400);
      throw new Error('You have already reviewed this organizer');
    }

    const review = await Review.create({
      userId: req.user._id,
      organizerId,
      rating,
      comment,
    });

    // Populate user info before returning
    await review.populate('userId', 'name email');

    res.status(201).json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update own review
 * @route   PUT /api/reviews/:id
 * @access  Private (review owner only)
 */
const updateReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      res.status(404);
      throw new Error('Review not found');
    }

    // Check ownership
    if (review.userId.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to update this review');
    }

    // Update rating and/or comment
    if (req.body.rating) review.rating = req.body.rating;
    if (req.body.comment !== undefined) review.comment = req.body.comment;

    await review.save(); // Triggers post-save hook to recalculate rating
    await review.populate('userId', 'name email');

    res.json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a review
 * @route   DELETE /api/reviews/:id
 * @access  Private (review owner or admin)
 */
const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      res.status(404);
      throw new Error('Review not found');
    }

    // Check ownership or admin role
    if (
      review.userId.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      res.status(403);
      throw new Error('Not authorized to delete this review');
    }

    await Review.findOneAndDelete({ _id: req.params.id });

    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getReviewsByOrganizer,
  createReview,
  updateReview,
  deleteReview,
};
