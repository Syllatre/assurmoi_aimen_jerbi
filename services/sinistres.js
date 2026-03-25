const { Op } = require('sequelize');
const { Sinistre, Contrat, User, dbInstance } = require('../models')

const getAllSinistres = async (req, res) => {
    const whereClause = {};

    if (req.query?.status) {
        whereClause.status = req.query.status;
    }

    if (req.query?.insured_id) {
        whereClause.insured_id = req.query.insured_id;
    }

    if (req.query?.created_by) {
        whereClause.created_by = req.query.created_by;
    }

    if (req.query?.vehicle_registration) {
        whereClause.vehicle_registration = {
            [Op.like]: `%${req.query.vehicle_registration}%`
        };
    }

    const sinistres = await Sinistre.findAll({
        where: whereClause,
        include: [
            { model: Contrat, as: 'contrat', attributes: ['id', 'reference', 'type'] },
            { model: User, as: 'assure', attributes: ['id', 'firstname', 'lastname'] },
            { model: User, as: 'createur', attributes: ['id', 'firstname', 'lastname'] }
        ]
    });

    res.status(200).json({ sinistres })
}

const getSinistre = async (req, res) => {
    const id = req.params.id;
    const sinistre = await Sinistre.findOne({
        where: { id },
        include: [
            { model: Contrat, as: 'contrat' },
            { model: User, as: 'assure', attributes: ['id', 'firstname', 'lastname', 'email', 'phone'] },
            { model: User, as: 'createur', attributes: ['id', 'firstname', 'lastname'] },
            { model: User, as: 'validateur', attributes: ['id', 'firstname', 'lastname'] }
        ]
    })

    if (!sinistre) {
        return res.status(404).json({ message: 'Sinistre not found' })
    }

    res.status(200).json({ sinistre })
}

const createSinistre = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const {
            contrat_id, vehicle_registration, driver_firstname, driver_lastname,
            driver_is_insured, call_datetime, accident_datetime, context,
            liability_engaged, insured_id, created_by
        } = req.body

        // Calcul automatique du pourcentage de responsabilité
        let liability_percentage = 0;
        if (liability_engaged) {
            liability_percentage = req.body.liability_percentage || 100;
        }

        // Génération de la référence unique
        const count = await Sinistre.count({ transaction });
        const reference = `SIN-${new Date().getFullYear()}-${String(count + 1).padStart(4, '0')}`;

        const sinistre = await Sinistre.create({
            reference,
            contrat_id,
            vehicle_registration,
            driver_firstname,
            driver_lastname,
            driver_is_insured,
            call_datetime,
            accident_datetime,
            context,
            liability_engaged,
            liability_percentage,
            insured_id,
            created_by
        }, { transaction })

        await transaction.commit();
        return res.status(201).json({ sinistre })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on sinistre creation',
            stacktrace: err.errors
        })
    }
}

const updateSinistre = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const sinistre_id = req.params.id;
        const updateData = { ...req.body };

        // Calcul automatique : si pas de responsabilité, pourcentage = 0
        if (updateData.liability_engaged === false) {
            updateData.liability_percentage = 0;
        }

        const sinistre = await Sinistre.update(updateData, {
            where: { id: sinistre_id },
            transaction
        })

        await transaction.commit();
        return res.status(200).json({
            message: "Successfuly updated",
            sinistre
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on sinistre update',
            stacktrace: err.errors
        })
    }
}

const validateSinistre = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const sinistre_id = req.params.id;
        const { validated_by, approved } = req.body;

        const sinistre = await Sinistre.findOne({ where: { id: sinistre_id } });

        if (!sinistre) {
            await transaction.rollback();
            return res.status(404).json({ message: 'Sinistre not found' })
        }

        if (sinistre.status !== 'en_attente_validation') {
            await transaction.rollback();
            return res.status(400).json({ message: 'Sinistre is not pending validation' })
        }

        const newStatus = approved ? 'valide' : 'rejete';

        await sinistre.update({
            status: newStatus,
            validated_by,
            validated_at: new Date()
        }, { transaction })

        await transaction.commit();
        return res.status(200).json({
            message: `Sinistre ${newStatus}`,
            sinistre
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on sinistre validation',
            stacktrace: err.errors
        })
    }
}

const deleteSinistre = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const sinistre_id = req.params.id

        const status = await Sinistre.destroy({
            where: { id: sinistre_id },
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
            message: 'Error on sinistre deletion',
            stacktrace: err.errors
        })
    }
}

module.exports = {
    getAllSinistres,
    getSinistre,
    createSinistre,
    updateSinistre,
    validateSinistre,
    deleteSinistre
}
