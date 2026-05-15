/**
 * Organizer Routes
 * GET    /api/organizers            - List all (with filters)
 * GET    /api/organizers/locations   - Get unique locations
 * GET    /api/organizers/services    - Get unique services
 * POST   /api/organizers/compare     - Compare organizers
 * GET    /api/organizers/:id         - Get single organizer
 * POST   /api/organizers             - Create (admin)
 * PUT    /api/organizers/:id         - Update (admin)
 * DELETE /api/organizers/:id         - Delete (admin)
 * POST   /api/organizers/:id/images  - Upload images (admin)
 */
const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/organizerController');
const { protect, admin } = require('../middleware/auth');

// Public routes — order matters: specific routes before :id param
router.get('/locations', getLocations);
router.get('/services', getAllServices);
router.post('/compare', compareOrganizers);
router.get('/', getOrganizers);
router.get('/:id', getOrganizerById);

// Admin routes
router.post('/', protect, admin, createOrganizer);
router.put('/:id', protect, admin, updateOrganizer);
router.delete('/:id', protect, admin, deleteOrganizer);
router.post(
  '/:id/images',
  protect,
  admin,
  upload.array('images', 5),
  uploadImages
);

module.exports = router;
