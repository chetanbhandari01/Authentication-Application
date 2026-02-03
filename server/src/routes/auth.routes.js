import {Router} from 'express'
import { changeCurrentPassword, forgotPasswordRequest, getCurrentUser, login, logoutUser, refreshAccessToken, registerUser, resendEmailVerification, resetForgotPassword, verifyEmail } from '../controllers/auth.controllers.js';
import { validate } from '../middlewares/validator.middleware.js';
import { userChangeCurrentPasswordValidator, userForgotPasswordValidator, userLoginValidator, userRegisterValidator, userResetForgotPasswordValidator } from '../validators/index.js';
import { verifyJWT } from '../middlewares/auth.middleware.js';


const router = Router()

// unsecured router -> jwt not required
router.route("/register").post(userRegisterValidator(),validate,registerUser);

router.route("/login").post(userLoginValidator(),validate,login);

//  /:verificationToken is in url so params
router.route("/verify-email/:verificationToken").post(verifyEmail);

router.route("/refresh-token").post(refreshAccessToken);

//userForgotpassword validator check and than validate take error and send us
router.route("/forgot-password").post(userForgotPasswordValidator(),validate,forgotPasswordRequest)

router.route("/reset-password/:resetToken").post(userResetForgotPasswordValidator(),validate,resetForgotPassword)

//secure router -> jwt required
router.route("/logout").post(verifyJWT,logoutUser);

router.route("/current-user").post(verifyJWT,getCurrentUser);

router.route("/change-password").post(verifyJWT,userChangeCurrentPasswordValidator(),validate,changeCurrentPassword);

router.route("/resend-email-verification").post(verifyJWT,resendEmailVerification)


export default router;