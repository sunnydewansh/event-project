/**
 * Favorite Routes
 * GET  /api/favorites              - Get user's favorites (protected)
 * POST /api/favorites/:organizerId - Toggle favorite (protected)
 */
const express = require('express');
const router = express.Router();
const { getFavorites, toggleFavorite } = require('../controllers/favoriteController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getFavorites);
router.post('/:organizerId', protect, toggleFavorite);

module.exports = router;
