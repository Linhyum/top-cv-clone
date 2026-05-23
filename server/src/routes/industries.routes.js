const express = require('express');
const router = express.Router();

const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'src/uploads/industries');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});

var upload = multer({ storage: storage });

const { asyncHandler, authUser } = require('../auth/checkAuth');

const industriesController = require('../controller/industries.controller');

router.post('/create', upload.single('image'), asyncHandler(industriesController.createIndustries));
router.get('/list', asyncHandler(industriesController.getAllCategory));

module.exports = router;
