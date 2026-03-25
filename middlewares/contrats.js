const { checkSchema } = require('express-validator')

async function validateContratCreate(req, res, next) {
    const results = await checkSchema({
        reference: { notEmpty: { errorMessage: 'reference is required' } },
        type: { notEmpty: { errorMessage: 'type is required' } },
        insured_id: { isInt: { errorMessage: 'insured_id must be an integer' } },
        vehicle_registration: { notEmpty: { errorMessage: 'vehicle_registration is required' } },
        start_date: { isDate: { errorMessage: 'valid start_date is required' } },
        end_date: { isDate: { errorMessage: 'valid end_date is required' } }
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

async function validateContratUpdate(req, res, next) {
    const results = await checkSchema({
        type: { optional: true, notEmpty: { errorMessage: 'type cannot be empty' } },
        vehicle_registration: { optional: true, notEmpty: { errorMessage: 'vehicle_registration cannot be empty' } },
        start_date: { optional: true, isDate: { errorMessage: 'valid start_date is required' } },
        end_date: { optional: true, isDate: { errorMessage: 'valid end_date is required' } }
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
    validateContratCreate,
    validateContratUpdate
}
