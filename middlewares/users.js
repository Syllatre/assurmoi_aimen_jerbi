const { checkSchema } = require('express-validator')

async function validateUserCreate(req, res, next) {
    const results = await checkSchema({
        username: { notEmpty: { errorMessage: 'username is required' } },
        email: { isEmail: { errorMessage: 'valid email is required' } },
        password: { notEmpty: { errorMessage: 'password is required' } },
        role: {
            isIn: {
                options: [['admin', 'gestionnaire', 'charge_suivi', 'charge_clientele', 'assure']],
                errorMessage: 'invalid role'
            }
        }
    }).run(req);

    const errors = results.filter(r => !r.isEmpty());
    if (errors.length === 0) {
        return next();
    }

    res.status(400).json({
        message: "Validation failed",
        errors: errors.map(e => e.array()).flat()
    });
}

async function validateUserUpdate(req, res, next) {
    const results = await checkSchema({
        email: { optional: true, isEmail: { errorMessage: 'valid email is required' } },
        role: {
            optional: true,
            isIn: {
                options: [['admin', 'gestionnaire', 'charge_suivi', 'charge_clientele', 'assure']],
                errorMessage: 'invalid role'
            }
        }
    }).run(req);

    const errors = results.filter(r => !r.isEmpty());
    if (errors.length === 0) {
        return next();
    }

    res.status(400).json({
        message: "Validation failed",
        errors: errors.map(e => e.array()).flat()
    });
}

module.exports = {
    validateUserCreate,
    validateUserUpdate
}