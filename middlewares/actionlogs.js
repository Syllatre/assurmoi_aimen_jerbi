const { checkSchema, validationResult } = require('express-validator');

const validateActionLogCreate = [
    ...checkSchema({
        entity_type: {
            in: ['body'],
            notEmpty: { errorMessage: 'entity_type is required' },
            isString: { errorMessage: 'entity_type must be a string' },
            isIn: {
                options: [['User', 'Contrat', 'Sinistre', 'Dossier', 'Document']],
                errorMessage: 'entity_type must be one of: User, Contrat, Sinistre, Dossier, Document'
            }
        },
        entity_id: {
            in: ['body'],
            notEmpty: { errorMessage: 'entity_id is required' },
            isInt: { errorMessage: 'entity_id must be an integer' }
        },
        action: {
            in: ['body'],
            notEmpty: { errorMessage: 'action is required' },
            isString: { errorMessage: 'action must be a string' },
            isIn: {
                options: [['create', 'update', 'delete', 'validate', 'reject', 'advance', 'toggle_active']],
                errorMessage: 'action must be one of: create, update, delete, validate, reject, advance, toggle_active'
            }
        },
        description: {
            in: ['body'],
            optional: true,
            isString: { errorMessage: 'description must be a string' }
        },
        user_id: {
            in: ['body'],
            notEmpty: { errorMessage: 'user_id is required' },
            isInt: { errorMessage: 'user_id must be an integer' }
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
    validateActionLogCreate
};
