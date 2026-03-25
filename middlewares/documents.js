const { checkSchema } = require('express-validator')

async function validateDocumentCreate(req, res, next) {
    const results = await checkSchema({
        type: {
            isIn: {
                options: [['attestation_assurance', 'carte_grise', 'piece_identite', 'rapport_expert', 'facture', 'rib', 'autre']],
                errorMessage: 'invalid document type'
            }
        },
        file_path: { notEmpty: { errorMessage: 'file_path is required' } },
        original_filename: { notEmpty: { errorMessage: 'original_filename is required' } },
        uploaded_by: { isInt: { errorMessage: 'uploaded_by must be an integer' } }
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

async function validateDocumentValidation(req, res, next) {
    const results = await checkSchema({
        validated_by: { isInt: { errorMessage: 'validated_by must be an integer' } },
        approved: { isBoolean: { errorMessage: 'approved must be a boolean' } }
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
    validateDocumentCreate,
    validateDocumentValidation
}
