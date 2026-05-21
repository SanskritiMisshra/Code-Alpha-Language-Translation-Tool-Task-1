const express = require('express');
const { translateText } = require('../controllers/translateController');
const { validateTranslate } = require('../middleware/validator');

const router = express.Router();

router.post('/', validateTranslate, translateText);

module.exports = router;
