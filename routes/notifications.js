const express = require('express')
const router = express.Router();
const { validateNotificationCreate } = require('../middlewares/notifications')
const {
    getAllNotifications,
    getNotification,
    getUserNotifications,
    createNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification
} = require('../services/notifications');

router.get('/', getAllNotifications)

router.get('/user/:user_id', getUserNotifications)

router.patch('/user/:user_id/read-all', markAllAsRead)

router.get('/:id', getNotification)

router.post('/', validateNotificationCreate, createNotification)

router.patch('/:id/read', markAsRead)

router.delete('/:id', deleteNotification)

module.exports = router;
