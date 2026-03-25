const { checkSchema } = require('express-validator')

async function validateSinistreCreate(req, res, next) {
    const results = await checkSchema({
        contrat_id: { isInt: { errorMessage: 'contrat_id must be an integer' } },
        vehicle_registration: { notEmpty: { errorMessage: 'vehicle_registration is required' } },
        driver_firstname: { notEmpty: { errorMessage: 'driver_firstname is required' } },
        driver_lastname: { notEmpty: { errorMessage: 'driver_lastname is required' } },
        driver_is_insured: { isBoolean: { errorMessage: 'driver_is_insured must be a boolean' } },
        call_datetime: { notEmpty: { errorMessage: 'call_datetime is required' } },
        accident_datetime: { notEmpty: { errorMessage: 'accident_datetime is required' } },
        context: { notEmpty: { errorMessage: 'context is required' } },
        liability_engaged: { isBoolean: { errorMessage: 'liability_engaged must be a boolean' } },
        insured_id: { isInt: { errorMessage: 'insured_id must be an integer' } },
        created_by: { isInt: { errorMessage: 'created_by must be an integer' } }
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

async function validateSinistreUpdate(req, res, next) {
    const results = await checkSchema({
        status: {
            optional: true,
            isIn: {
                options: [['brouillon', 'en_attente_documents', 'en_attente_validation', 'valide', 'rejete']],
                errorMessage: 'invalid status'
            }
        },
        liability_percentage: {
            optional: true,
            isIn: {
                options: [[0, 50, 100]],
                errorMessage: 'liability_percentage must be 0, 50 or 100'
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
    validateSinistreCreate,
    validateSinistreUpdate
}
