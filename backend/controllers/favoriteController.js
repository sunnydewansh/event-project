/**
 * Favorite Controller
 * Toggle and list user's favorite organizers
 */
const User = require('../models/User');
const Organizer = require('../models/Organizer');

/**
 * @desc    Get user's favorite organizers
 * @route   GET /api/favorites
 * @access  Private
 */
const getFavorites = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate(
      'favorites',
      'name location priceRange averageRating totalReviews images services'
    );

    res.json({ success: true, data: user.favorites });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle favorite (add if not favorited, remove if already favorited)
 * @route   POST /api/favorites/:organizerId
 * @access  Private
 */
const toggleFavorite = async (req, res, next) => {
  try {
    const { organizerId } = req.params;

    // Check organizer exists
    const organizer = await Organizer.findById(organizerId);
    if (!organizer) {
      res.status(404);
      throw new Error('Organizer not found');
    }

    const user = await User.findById(req.user._id);
    const isFavorited = user.favorites.includes(organizerId);

    if (isFavorited) {
      // Remove from favorites
      user.favorites = user.favorites.filter(
        (id) => id.toString() !== organizerId
      );
      await user.save();
      res.json({
        success: true,
        message: 'Removed from favorites',
        isFavorited: false,
      });
    } else {
      // Add to favorites
      user.favorites.push(organizerId);
      await user.save();
      res.json({
        success: true,
        message: 'Added to favorites',
        isFavorited: true,
      });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { getFavorites, toggleFavorite };
