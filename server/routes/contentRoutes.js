const express = require('express');
const { getContent, getContentById, createContent, updateContent, deleteContent } = require('../controllers/contentController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.use(authMiddleware); // All content routes require auth

router.get('/', getContent);
router.get('/:id', getContentById);
router.post('/', createContent);
router.put('/:id', updateContent);
router.delete('/:id', deleteContent);

module.exports = router;
