const express = require('express')
const router = express.Router();
const { validateUserCreate, validateUserUpdate } = require('../middlewares/users')
const {
    getAllUsers,
    getUser,
    createUser,
    updateUser,
    toggleUserActive,
    deleteUser
} = require('../services/users');

router.get('/', getAllUsers)

router.get('/:id', getUser)

router.post('/', validateUserCreate, createUser)

router.put('/:id', validateUserUpdate, updateUser)

router.patch('/:id/toggle-active', toggleUserActive)

router.delete('/:id', deleteUser)

module.exports = router;