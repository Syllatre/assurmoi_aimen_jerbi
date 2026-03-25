const express = require('express')
const router = express.Router();
const { validateDossierCreate, validateDossierAdvance } = require('../middlewares/dossiers')
const {
    getAllDossiers,
    getDossier,
    createDossier,
    advanceDossier,
    deleteDossier
} = require('../services/dossiers');

router.get('/', getAllDossiers)

router.get('/:id', getDossier)

router.post('/', validateDossierCreate, createDossier)

router.patch('/:id/advance', validateDossierAdvance, advanceDossier)

router.delete('/:id', deleteDossier)

module.exports = router;
