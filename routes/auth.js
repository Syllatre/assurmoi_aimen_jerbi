const express = require('express')
const router = express.Router();
const {
    validatePasswordResetRequest,
    validatePasswordReset,
    validateTwoFactorRequest,
    validateTwoFactorVerify
} = require('../middlewares/auth')
const {
    requestPasswordReset,
    verifyResetToken,
    resetPassword,
    requestTwoFactorCode,
    verifyTwoFactorCode
} = require('../services/auth');

// Password Reset
router.post('/password-reset/request', validatePasswordResetRequest, requestPasswordReset)

router.get('/password-reset/verify/:token', verifyResetToken)

router.post('/password-reset/reset', validatePasswordReset, resetPassword)

// Two-Factor Authentication
router.post('/2fa/request', validateTwoFactorRequest, requestTwoFactorCode)

router.post('/2fa/verify', validateTwoFactorVerify, verifyTwoFactorCode)

module.exports = router;
