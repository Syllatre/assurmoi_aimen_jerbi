const express = require('express')
const router = express.Router();
const { validateContratCreate, validateContratUpdate } = require('../middlewares/contrats')
const {
    getAllContrats,
    getContrat,
    createContrat,
    updateContrat,
    deleteContrat
} = require('../services/contrats');

router.get('/', getAllContrats)

router.get('/:id', getContrat)

router.post('/', validateContratCreate, createContrat)

router.put('/:id', validateContratUpdate, updateContrat)

router.delete('/:id', deleteContrat)

module.exports = router;
