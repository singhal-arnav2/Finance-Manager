const express = require('express');
const router = express.Router();

const {
    getAccountsByProfile,
    createAccount,
    updateAccount,
    deleteAccount
} = require('../controllers/accountController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, createAccount);

router.route('/profile/:profileId')
    .get(protect, getAccountsByProfile);

router.route('/:id')
    .put(protect, updateAccount)
    .delete(protect, deleteAccount);

module.exports = router;
