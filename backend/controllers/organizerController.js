/**
 * Organizer Controller
 * Full CRUD operations for event organizers
 * Includes search, filter, sort, and pagination
 */
const Organizer = require('../models/Organizer');
const multer = require('multer');
const path = require('path');

// ─── Multer config for image uploads ─────────────────────────────────────────
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp|gif/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = allowedTypes.test(file.mimetype);
  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Only image files (jpeg, jpg, png, webp, gif) are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
});

/**
 * @desc    Get all organizers with search, filter, sort, pagination
 * @route   GET /api/organizers
 * @access  Public
 *
 * Query Parameters:
 *   search    - Text search on name/location
 *   location  - Filter by location (exact match, case-insensitive)
 *   services  - Comma-separated services to filter by
 *   minPrice  - Minimum price filter
 *   maxPrice  - Maximum price filter
 *   sort      - Sort option: 'price_asc', 'price_desc', 'rating_desc', 'rating_asc', 'newest'
 *   page      - Page number (default: 1)
 *   limit     - Items per page (default: 9)
 */
const getOrganizers = async (req, res, next) => {
  try {
    const {
      search,
      location,
      services,
      minPrice,
      maxPrice,
      sort,
      page = 1,
      limit = 9,
    } = req.query;

    // Build filter object
    const filter = {};

    // Text search on name/location
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    // Location filter (case-insensitive exact match)
    if (location) {
      filter.location = { $regex: new RegExp(`^${location}$`, 'i') };
    }

    // Services filter — must include ALL specified services
    if (services) {
      const serviceArray = services.split(',').map((s) => s.trim());
      filter.services = { $all: serviceArray };
    }

    // Price range filter
    if (minPrice || maxPrice) {
      filter['priceRange.min'] = {};
      filter['priceRange.max'] = {};
      if (minPrice) {
        filter['priceRange.max'].$gte = Number(minPrice);
      }
      if (maxPrice) {
        filter['priceRange.min'].$lte = Number(maxPrice);
      }
      // Clean up empty objects
      if (Object.keys(filter['priceRange.min']).length === 0)
        delete filter['priceRange.min'];
      if (Object.keys(filter['priceRange.max']).length === 0)
        delete filter['priceRange.max'];
    }

    // Sort options
    let sortOption = { createdAt: -1 }; // Default: newest first
    switch (sort) {
      case 'price_asc':
        sortOption = { 'priceRange.min': 1 };
        break;
      case 'price_desc':
        sortOption = { 'priceRange.min': -1 };
        break;
      case 'rating_desc':
        sortOption = { averageRating: -1 };
        break;
      case 'rating_asc':
        sortOption = { averageRating: 1 };
        break;
      case 'newest':
        sortOption = { createdAt: -1 };
        break;
    }

    // Pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Execute queries
    const [organizers, total] = await Promise.all([
      Organizer.find(filter).sort(sortOption).skip(skip).limit(limitNum),
      Organizer.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: organizers,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single organizer by ID
 * @route   GET /api/organizers/:id
 * @access  Public
 */
const getOrganizerById = async (req, res, next) => {
  try {
    const organizer = await Organizer.findById(req.params.id);
    if (!organizer) {
      res.status(404);
      throw new Error('Organizer not found');
    }
    res.json({ success: true, data: organizer });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new organizer
 * @route   POST /api/organizers
 * @access  Admin
 */
const createOrganizer = async (req, res, next) => {
  try {
    const organizer = await Organizer.create(req.body);
    res.status(201).json({ success: true, data: organizer });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing organizer
 * @route   PUT /api/organizers/:id
 * @access  Admin
 */
const updateOrganizer = async (req, res, next) => {
  try {
    const organizer = await Organizer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!organizer) {
      res.status(404);
      throw new Error('Organizer not found');
    }
    res.json({ success: true, data: organizer });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete an organizer
 * @route   DELETE /api/organizers/:id
 * @access  Admin
 */
const deleteOrganizer = async (req, res, next) => {
  try {
    const organizer = await Organizer.findByIdAndDelete(req.params.id);
    if (!organizer) {
      res.status(404);
      throw new Error('Organizer not found');
    }
    res.json({ success: true, message: 'Organizer deleted successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Upload images for an organizer
 * @route   POST /api/organizers/:id/images
 * @access  Admin
 */
const uploadImages = async (req, res, next) => {
  try {
    const organizer = await Organizer.findById(req.params.id);
    if (!organizer) {
      res.status(404);
      throw new Error('Organizer not found');
    }

    if (!req.files || req.files.length === 0) {
      res.status(400);
      throw new Error('No images uploaded');
    }

    // Add uploaded file paths to organizer's images array
    const imagePaths = req.files.map((file) => `/uploads/${file.filename}`);
    organizer.images.push(...imagePaths);
    await organizer.save();

    res.json({ success: true, data: organizer });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Compare multiple organizers
 * @route   POST /api/organizers/compare
 * @access  Public
 */
const compareOrganizers = async (req, res, next) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length < 2) {
      res.status(400);
      throw new Error('Please provide at least 2 organizer IDs to compare');
    }

    if (ids.length > 4) {
      res.status(400);
      throw new Error('Cannot compare more than 4 organizers at once');
    }

    const organizers = await Organizer.find({ _id: { $in: ids } });
    res.json({ success: true, data: organizers });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all unique locations (for filter dropdown)
 * @route   GET /api/organizers/locations
 * @access  Public
 */
const getLocations = async (req, res, next) => {
  try {
    const locations = await Organizer.distinct('location');
    res.json({ success: true, data: locations });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all unique services (for filter checkboxes)
 * @route   GET /api/organizers/services
 * @access  Public
 */
const getAllServices = async (req, res, next) => {
  try {
    const organizers = await Organizer.find({}, 'services');
    const allServices = [
      ...new Set(organizers.flatMap((org) => org.services)),
    ];
    res.json({ success: true, data: allServices.sort() });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOrganizers,
  getOrganizerById,
  createOrganizer,
  updateOrganizer,
  deleteOrganizer,
  uploadImages,
  compareOrganizers,
  getLocations,
  getAllServices,
  upload,
};
