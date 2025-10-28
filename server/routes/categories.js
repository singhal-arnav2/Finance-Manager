const express = require('express');
const router = express.Router();
const {
    getCategoriesByProfile,
    createCategory,
    updateCategory,
    deleteCategory
} = require('../controllers/categoryController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, createCategory);

router.route('/profile/:profileId')
    .get(protect, getCategoriesByProfile);

router.route('/:id')
    .put(protect, updateCategory)
    .delete(protect, deleteCategory);

module.exports = router;
