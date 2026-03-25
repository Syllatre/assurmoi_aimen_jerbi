const express = require('express')
const router = express.Router();
const { validateDocumentCreate, validateDocumentValidation } = require('../middlewares/documents')
const {
    getAllDocuments,
    getDocument,
    createDocument,
    validateDocument,
    deleteDocument
} = require('../services/documents');

router.get('/', getAllDocuments)

router.get('/:id', getDocument)

router.post('/', validateDocumentCreate, createDocument)

router.patch('/:id/validate', validateDocumentValidation, validateDocument)

router.delete('/:id', deleteDocument)

module.exports = router;
