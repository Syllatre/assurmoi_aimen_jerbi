const express = require('express')
const router = express.Router();
const { validateActionLogCreate } = require('../middlewares/actionlogs')
const {
    getAllActionLogs,
    getActionLog,
    createActionLog,
    getEntityHistory
} = require('../services/actionlogs');

router.get('/', getAllActionLogs)

router.get('/entity/:entity_type/:entity_id', getEntityHistory)

router.get('/:id', getActionLog)

router.post('/', validateActionLogCreate, createActionLog)

module.exports = router;
