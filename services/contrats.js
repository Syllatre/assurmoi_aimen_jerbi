const { Op } = require('sequelize');
const { Contrat, User, dbInstance } = require('../models')

const getAllContrats = async (req, res) => {
    const whereClause = {};

    if (req.query?.insured_id) {
        whereClause.insured_id = req.query.insured_id;
    }

    if (req.query?.is_active !== undefined) {
        whereClause.is_active = req.query.is_active === 'true';
    }

    if (req.query?.vehicle_registration) {
        whereClause.vehicle_registration = {
            [Op.like]: `%${req.query.vehicle_registration}%`
        };
    }

    const contrats = await Contrat.findAll({
        where: whereClause,
        include: [{ model: User, as: 'assure', attributes: ['id', 'firstname', 'lastname', 'email'] }]
    });

    res.status(200).json({ contrats })
}

const getContrat = async (req, res) => {
    const id = req.params.id;
    const contrat = await Contrat.findOne({
        where: { id },
        include: [{ model: User, as: 'assure', attributes: ['id', 'firstname', 'lastname', 'email'] }]
    })

    if (!contrat) {
        return res.status(404).json({ message: 'Contrat not found' })
    }

    res.status(200).json({ contrat })
}

const createContrat = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { reference, type, insured_id, vehicle_registration, franchise_amount, start_date, end_date } = req.body

        const contrat = await Contrat.create({
            reference,
            type,
            insured_id,
            vehicle_registration,
            franchise_amount: franchise_amount || 0,
            start_date,
            end_date
        }, { transaction })

        await transaction.commit();
        return res.status(201).json({ contrat })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on contrat creation',
            stacktrace: err.errors
        })
    }
}

const updateContrat = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { reference, type, insured_id, vehicle_registration, franchise_amount, start_date, end_date, is_active } = req.body
        const contrat_id = req.params.id

        const contrat = await Contrat.update({
            reference,
            type,
            insured_id,
            vehicle_registration,
            franchise_amount,
            start_date,
            end_date,
            is_active
        }, {
            where: { id: contrat_id },
            transaction
        })

        await transaction.commit();
        return res.status(200).json({
            message: "Successfuly updated",
            contrat
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on contrat update',
            stacktrace: err.errors
        })
    }
}

const deleteContrat = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const contrat_id = req.params.id

        const status = await Contrat.destroy({
            where: { id: contrat_id },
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
            message: 'Error on contrat deletion',
            stacktrace: err.errors
        })
    }
}

module.exports = {
    getAllContrats,
    getContrat,
    createContrat,
    updateContrat,
    deleteContrat
}
