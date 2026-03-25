const { ActionLog, User, dbInstance } = require('../models')
const { Op } = require('sequelize')

const getAllActionLogs = async (req, res) => {
    const whereClause = {};

    if (req.query?.entity_type) {
        whereClause.entity_type = req.query.entity_type;
    }

    if (req.query?.entity_id) {
        whereClause.entity_id = req.query.entity_id;
    }

    if (req.query?.action) {
        whereClause.action = req.query.action;
    }

    if (req.query?.user_id) {
        whereClause.user_id = req.query.user_id;
    }

    const actionLogs = await ActionLog.findAll({
        where: whereClause,
        include: [
            { model: User, as: 'user', attributes: ['id', 'firstname', 'lastname', 'role'] }
        ],
        order: [['createdAt', 'DESC']]
    });

    res.status(200).json({ actionLogs })
}

const getActionLog = async (req, res) => {
    const id = req.params.id;
    const actionLog = await ActionLog.findOne({
        where: { id },
        include: [
            { model: User, as: 'user', attributes: ['id', 'firstname', 'lastname', 'role'] }
        ]
    })

    if (!actionLog) {
        return res.status(404).json({ message: 'ActionLog not found' })
    }

    res.status(200).json({ actionLog })
}

const createActionLog = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { entity_type, entity_id, action, description, user_id } = req.body

        const actionLog = await ActionLog.create({
            entity_type,
            entity_id,
            action,
            description: description || null,
            user_id
        }, { transaction })

        await transaction.commit();
        return res.status(201).json({ actionLog })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on action log creation',
            stacktrace: err.errors
        })
    }
}

const getEntityHistory = async (req, res) => {
    const { entity_type, entity_id } = req.params;

    const actionLogs = await ActionLog.findAll({
        where: { entity_type, entity_id },
        include: [
            { model: User, as: 'user', attributes: ['id', 'firstname', 'lastname', 'role'] }
        ],
        order: [['createdAt', 'DESC']]
    });

    res.status(200).json({ actionLogs })
}

module.exports = {
    getAllActionLogs,
    getActionLog,
    createActionLog,
    getEntityHistory
}
