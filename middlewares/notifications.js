const { checkSchema, validationResult } = require('express-validator');

const validateNotificationCreate = [
    ...checkSchema({
        user_id: {
            in: ['body'],
            notEmpty: { errorMessage: 'user_id is required' },
            isInt: { errorMessage: 'user_id must be an integer' }
        },
        type: {
            in: ['body'],
            notEmpty: { errorMessage: 'type is required' },
            isIn: {
                options: [[
                    'sinistre_cree', 'sinistre_valide', 'sinistre_rejete',
                    'dossier_ouvert', 'dossier_avance', 'dossier_cloture',
                    'document_uploade', 'document_valide', 'document_rejete',
                    'general'
                ]],
                errorMessage: 'type must be a valid notification type'
            }
        },
        title: {
            in: ['body'],
            notEmpty: { errorMessage: 'title is required' },
            isString: { errorMessage: 'title must be a string' }
        },
        message: {
            in: ['body'],
            notEmpty: { errorMessage: 'message is required' },
            isString: { errorMessage: 'message must be a string' }
        },
        entity_type: {
            in: ['body'],
            optional: true,
            isString: { errorMessage: 'entity_type must be a string' }
        },
        entity_id: {
            in: ['body'],
            optional: true,
            isInt: { errorMessage: 'entity_id must be an integer' }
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
    validateNotificationCreate
};
