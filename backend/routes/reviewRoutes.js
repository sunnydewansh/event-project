/**
 * Review Routes
 * GET    /api/reviews/organizer/:organizerId  - Get reviews for organizer
 * POST   /api/reviews                          - Create review (protected)
 * PUT    /api/reviews/:id                      - Update review (owner)
 * DELETE /api/reviews/:id                      - Delete review (owner/admin)
 */
const express = require('express');
const router = express.Router();
const {
  getReviewsByOrganizer,
  createReview,
  updateReview,
  deleteReview,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

// Public
router.get('/organizer/:organizerId', getReviewsByOrganizer);

// Protected
router.post('/', protect, createReview);
router.put('/:id', protect, updateReview);
router.delete('/:id', protect, deleteReview);

module.exports = router;
