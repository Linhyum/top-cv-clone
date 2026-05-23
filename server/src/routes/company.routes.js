const express = require('express');
const router = express.Router();
const companyController = require('../controller/company.controller');
const { asyncHandler, authUser } = require('../auth/checkAuth');

const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'src/uploads/logo');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});

var upload = multer({ storage: storage });

// Protected routes (require login)
router.get('/me', authUser, asyncHandler(companyController.getMyCompany));
router.put('/me', authUser, asyncHandler(companyController.updateCompany));
router.put('/me/logo', authUser, asyncHandler(companyController.uploadLogo));
router.put('/me/cover', authUser, asyncHandler(companyController.uploadCover));
router.get('/dashboard', authUser, asyncHandler(companyController.getDashboardStats));
router.post('/create', authUser, upload.single('logo'), asyncHandler(companyController.createCompany));

router.get('/list', asyncHandler(companyController.getAllCompany));
router.put('/update/:id', asyncHandler(companyController.updateStatusCompany));

// Public routes
router.get('/:id', asyncHandler(companyController.getCompanyById));

module.exports = router;
