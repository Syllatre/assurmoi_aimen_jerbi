const { Op } = require('sequelize');
const { User, dbInstance } = require('../models')

const getAllUsers = async (req, res) => {
    let queryParam = {};
    const whereClause = {};

    if (req.query?.search) {
        whereClause[Op.or] = [
            { firstname: { [Op.like]: `%${req.query.search}%` } },
            { lastname: { [Op.like]: `%${req.query.search}%` } },
            { username: { [Op.like]: `%${req.query.search}%` } }
        ];
    }

    if (req.query?.role) {
        whereClause.role = req.query.role;
    }

    if (req.query?.is_active !== undefined) {
        whereClause.is_active = req.query.is_active === 'true';
    }

    if (Object.keys(whereClause).length > 0) {
        queryParam.where = whereClause;
    }

    const users = await User.findAll(queryParam);
    res.status(200).json({ users })
}

const getUser = async (req, res) => {
    const id = req.params.id;
    const user = await User.findOne({ where: { id } })

    if (!user) {
        return res.status(404).json({ message: 'User not found' })
    }

    res.status(200).json({ user })
}

const createUser = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { username, firstname, lastname, email, password, phone, role } = req.body
        const user = await User.create({
            username,
            firstname,
            lastname,
            email,
            password,
            phone,
            role
        }, { transaction })

        await transaction.commit();
        return res.status(201).json({ user })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on user creation',
            stacktrace: err.errors
        })
    }
}

const updateUser = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { username, firstname, lastname, email, password, phone, role } = req.body
        const user_id = req.params.id

        const user = await User.update({
            username,
            firstname,
            lastname,
            email,
            password,
            phone,
            role
        }, {
            where: { id: user_id },
            transaction
        })

        await transaction.commit();
        return res.status(200).json({
            message: "Successfuly updated",
            user
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on user update',
            stacktrace: err.errors
        })
    }
}

const toggleUserActive = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const user_id = req.params.id
        const user = await User.findOne({ where: { id: user_id } })

        if (!user) {
            await transaction.rollback();
            return res.status(404).json({ message: 'User not found' })
        }

        await user.update({ is_active: !user.is_active }, { transaction })

        await transaction.commit();
        return res.status(200).json({
            message: `User ${user.is_active ? 'activated' : 'deactivated'}`,
            user
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on user status toggle',
            stacktrace: err.errors
        })
    }
}

const deleteUser = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const user_id = req.params.id

        const status = await User.destroy({
            where: { id: user_id },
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
            message: 'Error on user deletion',
            stacktrace: err.errors
        })
    }
}

module.exports = {
    getAllUsers,
    getUser,
    createUser,
    updateUser,
    toggleUserActive,
    deleteUser
}