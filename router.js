const express = require("express");
const { registerController, loginController, updateuserProfileController, updateAdminProfileController, getAllUsersController, googleLoginController } = require("./controller/userController");
const jwtMiddleware = require("./middlewares/jwtMiddleware");
const { addBookController, getHomeBookController, getAllBookController, getAllUserAddedBookController, removeUserAddedBooks, getUserBoughtBook, viewBookController, approveBookController, makePaymentController } = require("./controller/bookController");
const multerConfig = require("./middlewares/imageMulterMiddleware");
const adminJwtMiddlware = require("./middlewares/adminJwtMiddleware");
const router = express.Router()

router.post('/register', registerController)

router.post('/login', loginController)

// google login 
router.post('/google-login', googleLoginController)

router.post('/add-book', jwtMiddleware, multerConfig.array('uploadImages',3), addBookController)

// get home books 
router.get('/home-books', getHomeBookController)

// get all books 
router.get('/all-books', jwtMiddleware, getAllBookController)

// get all user added books 
router.get('/user-books', jwtMiddleware, getAllUserAddedBookController)

// remove user added book 
router.delete('/remove-book/:id', jwtMiddleware, removeUserAddedBooks)

// get user brought book 
router.get('/user-boughtbook', jwtMiddleware, getUserBoughtBook)

// view book 
router.get('/view-book/:id', jwtMiddleware, viewBookController)

// update user profile
router.put('/update-profile', jwtMiddleware, multerConfig.single('profileImage'), updateuserProfileController)

// payment 
router.post('/make-payment', jwtMiddleware, makePaymentController)

// ------------admin.............

// all books - admin
router.get('/admin-allbooks', adminJwtMiddlware, getAllBookController)

// update book status 
router.put('/admin-updatebook/:id', adminJwtMiddlware, approveBookController)

// update admin profile 
router.put('/admin-updateprofile', adminJwtMiddlware, multerConfig.single('profileImage'), updateAdminProfileController)

// get all users 
router.get('/admin-allusers', adminJwtMiddlware, getAllUsersController)

module.exports = router