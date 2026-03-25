const express = require('express')
const router = express.Router();
const { validateSinistreCreate, validateSinistreUpdate } = require('../middlewares/sinistres')
const {
    getAllSinistres,
    getSinistre,
    createSinistre,
    updateSinistre,
    validateSinistre,
    deleteSinistre
} = require('../services/sinistres');

router.get('/', getAllSinistres)

router.get('/:id', getSinistre)

router.post('/', validateSinistreCreate, createSinistre)

router.put('/:id', validateSinistreUpdate, updateSinistre)

router.patch('/:id/validate', validateSinistre)

router.delete('/:id', deleteSinistre)

module.exports = router;
