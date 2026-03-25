const { checkSchema, validationResult } = require('express-validator');

const validatePasswordResetRequest = [
    ...checkSchema({
        email: {
            in: ['body'],
            notEmpty: { errorMessage: 'email is required' },
            isEmail: { errorMessage: 'email must be a valid email address' }
        }
    }),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

const validatePasswordReset = [
    ...checkSchema({
        token: {
            in: ['body'],
            notEmpty: { errorMessage: 'token is required' },
            isString: { errorMessage: 'token must be a string' }
        },
        new_password: {
            in: ['body'],
            notEmpty: { errorMessage: 'new_password is required' },
            isLength: {
                options: { min: 8 },
                errorMessage: 'new_password must be at least 8 characters'
            }
        }
    }),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

const validateTwoFactorRequest = [
    ...checkSchema({
        user_id: {
            in: ['body'],
            notEmpty: { errorMessage: 'user_id is required' },
            isInt: { errorMessage: 'user_id must be an integer' }
        },
        method: {
            in: ['body'],
            notEmpty: { errorMessage: 'method is required' },
            isIn: {
                options: [['email', 'sms']],
                errorMessage: 'method must be email or sms'
            }
        }
    }),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

const validateTwoFactorVerify = [
    ...checkSchema({
        user_id: {
            in: ['body'],
            notEmpty: { errorMessage: 'user_id is required' },
            isInt: { errorMessage: 'user_id must be an integer' }
        },
        code: {
            in: ['body'],
            notEmpty: { errorMessage: 'code is required' },
            isString: { errorMessage: 'code must be a string' }
        }
    }),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

module.exports = {
    validatePasswordResetRequest,
    validatePasswordReset,
    validateTwoFactorRequest,
    validateTwoFactorVerify
};
