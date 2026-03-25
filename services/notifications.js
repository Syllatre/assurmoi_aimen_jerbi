const { Notification, User, dbInstance } = require('../models')

const getAllNotifications = async (req, res) => {
    const whereClause = {};

    if (req.query?.user_id) {
        whereClause.user_id = req.query.user_id;
    }

    if (req.query?.type) {
        whereClause.type = req.query.type;
    }

    if (req.query?.is_read !== undefined) {
        whereClause.is_read = req.query.is_read === 'true';
    }

    const notifications = await Notification.findAll({
        where: whereClause,
        include: [
            { model: User, as: 'destinataire', attributes: ['id', 'firstname', 'lastname', 'role'] }
        ],
        order: [['createdAt', 'DESC']]
    });

    res.status(200).json({ notifications })
}

const getNotification = async (req, res) => {
    const id = req.params.id;
    const notification = await Notification.findOne({
        where: { id },
        include: [
            { model: User, as: 'destinataire', attributes: ['id', 'firstname', 'lastname', 'role'] }
        ]
    })

    if (!notification) {
        return res.status(404).json({ message: 'Notification not found' })
    }

    res.status(200).json({ notification })
}

const getUserNotifications = async (req, res) => {
    const user_id = req.params.user_id;

    const whereClause = { user_id };

    if (req.query?.is_read !== undefined) {
        whereClause.is_read = req.query.is_read === 'true';
    }

    if (req.query?.type) {
        whereClause.type = req.query.type;
    }

    const notifications = await Notification.findAll({
        where: whereClause,
        order: [['createdAt', 'DESC']]
    });

    res.status(200).json({ notifications })
}

const createNotification = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { user_id, type, title, message, entity_type, entity_id } = req.body

        const notification = await Notification.create({
            user_id,
            type,
            title,
            message,
            entity_type: entity_type || null,
            entity_id: entity_id || null
        }, { transaction })

        await transaction.commit();
        return res.status(201).json({ notification })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on notification creation',
            stacktrace: err.errors
        })
    }
}

const markAsRead = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const id = req.params.id;

        const notification = await Notification.findOne({ where: { id } });

        if (!notification) {
            await transaction.rollback();
            return res.status(404).json({ message: 'Notification not found' })
        }

        if (notification.is_read) {
            await transaction.rollback();
            return res.status(400).json({ message: 'Notification already read' })
        }

        await notification.update({
            is_read: true,
            read_at: new Date()
        }, { transaction })

        await transaction.commit();
        return res.status(200).json({
            message: 'Notification marked as read',
            notification
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error marking notification as read',
            stacktrace: err.errors
        })
    }
}

const markAllAsRead = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const user_id = req.params.user_id;

        await Notification.update(
            { is_read: true, read_at: new Date() },
            { where: { user_id, is_read: false }, transaction }
        );

        await transaction.commit();
        return res.status(200).json({
            message: 'All notifications marked as read'
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error marking notifications as read',
            stacktrace: err.errors
        })
    }
}

const deleteNotification = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const id = req.params.id;

        const status = await Notification.destroy({
            where: { id },
            transaction
        })

        await transaction.commit();
        return res.status(200).json({
            message: 'Successfully deleted',
            status
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on notification deletion',
            stacktrace: err.errors
        })
    }
}

module.exports = {
    getAllNotifications,
    getNotification,
    getUserNotifications,
    createNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification
}
