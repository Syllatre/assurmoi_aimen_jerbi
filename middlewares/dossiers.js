const { checkSchema } = require('express-validator')

const ALL_STATUSES = [
    'initialise', 'demande_expertise', 'expertise_planifiee', 'expertise_realisee',
    'intervention_a_planifier', 'intervention_planifiee',
    'prise_en_charge_a_planifier', 'prise_en_charge_planifiee', 'prise_en_charge_realisee',
    'intervention_en_cours', 'restitution_a_planifier', 'restitution_en_cours',
    'vehicule_restitue', 'en_attente_facture', 'en_attente_reglement', 'reglement_realise',
    'estimation_indemnisation', 'en_attente_approbation_client',
    'indemnisation_acceptee', 'indemnisation_en_attente_reglement',
    'refacturation_tiers', 'clos'
];

async function validateDossierCreate(req, res, next) {
    const results = await checkSchema({
        sinistre_id: { isInt: { errorMessage: 'sinistre_id must be an integer' } }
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

async function validateDossierAdvance(req, res, next) {
    const results = await checkSchema({
        status: {
            optional: true,
            isIn: { options: [ALL_STATUSES], errorMessage: 'invalid status' }
        },
        diagnostic: {
            optional: true,
            isIn: { options: [['reparable', 'non_reparable']], errorMessage: 'diagnostic must be reparable or non_reparable' }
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
    validateDossierCreate,
    validateDossierAdvance
}
