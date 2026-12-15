import express from "express"
import { registerUser, loginUser, googleLogin, logoutUser, forgotPassword, resetPassword} from "../controllers/authController.js"
import { protect } from "../middleware/authMiddleware.js"

const router = express.Router()

// User registration
router.post('/register', registerUser)

// user login
router.post('/login', loginUser)

// google login
router.post('/google', googleLogin)

// logout
router.post('/logout',protect,logoutUser)

// forgot password
router.post("/forgot-password", forgotPassword)

router.post("/reset-password/:token",resetPassword)
export default router