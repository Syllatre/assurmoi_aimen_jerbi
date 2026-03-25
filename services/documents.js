const { Document, Sinistre, Dossier, User, dbInstance } = require('../models')

const TYPES_REQUIRING_VALIDATION = ['attestation_assurance'];

const getAllDocuments = async (req, res) => {
    const whereClause = {};

    if (req.query?.sinistre_id) {
        whereClause.sinistre_id = req.query.sinistre_id;
    }

    if (req.query?.dossier_id) {
        whereClause.dossier_id = req.query.dossier_id;
    }

    if (req.query?.type) {
        whereClause.type = req.query.type;
    }

    if (req.query?.validation_status) {
        whereClause.validation_status = req.query.validation_status;
    }

    if (req.query?.validation_required !== undefined) {
        whereClause.validation_required = req.query.validation_required === 'true';
    }

    const documents = await Document.findAll({
        where: whereClause,
        include: [
            { model: User, as: 'uploadeur', attributes: ['id', 'firstname', 'lastname'] },
            { model: User, as: 'validateur', attributes: ['id', 'firstname', 'lastname'] }
        ]
    });

    res.status(200).json({ documents })
}

const getDocument = async (req, res) => {
    const id = req.params.id;
    const document = await Document.findOne({
        where: { id },
        include: [
            { model: Sinistre, as: 'sinistre', attributes: ['id', 'reference'] },
            { model: Dossier, as: 'dossier', attributes: ['id', 'numero_dossier'] },
            { model: User, as: 'uploadeur', attributes: ['id', 'firstname', 'lastname'] },
            { model: User, as: 'validateur', attributes: ['id', 'firstname', 'lastname'] }
        ]
    })

    if (!document) {
        return res.status(404).json({ message: 'Document not found' })
    }

    res.status(200).json({ document })
}

const createDocument = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { sinistre_id, dossier_id, type, file_path, original_filename, uploaded_by } = req.body

        // L'attestation d'assurance necessite une validation du gestionnaire
        const validation_required = TYPES_REQUIRING_VALIDATION.includes(type);

        const document = await Document.create({
            sinistre_id: sinistre_id || null,
            dossier_id: dossier_id || null,
            type,
            file_path,
            original_filename,
            validation_required,
            validation_status: 'en_attente',
            uploaded_by
        }, { transaction })

        await transaction.commit();
        return res.status(201).json({ document })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on document creation',
            stacktrace: err.errors
        })
    }
}

const validateDocument = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const document_id = req.params.id;
        const { validated_by, approved } = req.body;

        const document = await Document.findOne({ where: { id: document_id } });

        if (!document) {
            await transaction.rollback();
            return res.status(404).json({ message: 'Document not found' })
        }

        if (!document.validation_required) {
            await transaction.rollback();
            return res.status(400).json({ message: 'This document does not require validation' })
        }

        if (document.validation_status !== 'en_attente') {
            await transaction.rollback();
            return res.status(400).json({ message: 'Document has already been reviewed' })
        }

        const newStatus = approved ? 'approuve' : 'rejete';

        await document.update({
            validation_status: newStatus,
            validated_by,
            validated_at: new Date()
        }, { transaction })

        await transaction.commit();
        return res.status(200).json({
            message: `Document ${newStatus}`,
            document
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on document validation',
            stacktrace: err.errors
        })
    }
}

const deleteDocument = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const document_id = req.params.id

        const status = await Document.destroy({
            where: { id: document_id },
            transaction
        })

        await transaction.commit();
        return res.status(200).json({
            message: "Successfuly deleted",
            status
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on document deletion',
            stacktrace: err.errors
        })
    }
}

module.exports = {
    getAllDocuments,
    getDocument,
    createDocument,
    validateDocument,
    deleteDocument
}
