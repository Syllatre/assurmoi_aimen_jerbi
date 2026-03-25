const { PasswordReset, TwoFactorCode, User, dbInstance } = require('../models')
const crypto = require('crypto')
const { Op } = require('sequelize')

// ===================== PASSWORD RESET =====================

const requestPasswordReset = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { email } = req.body;

        const user = await User.findOne({ where: { email } });

        if (!user) {
            await transaction.rollback();
            return res.status(404).json({ message: 'User not found with this email' })
        }

        // Invalider les anciens tokens non utilisés
        await PasswordReset.update(
            { used: true, used_at: new Date() },
            { where: { user_id: user.id, used: false }, transaction }
        );

        // Générer un nouveau token
        const token = crypto.randomBytes(32).toString('hex');
        const expires_at = new Date(Date.now() + 60 * 60 * 1000); // 1 heure

        const passwordReset = await PasswordReset.create({
            user_id: user.id,
            token,
            expires_at
        }, { transaction })

        await transaction.commit();

        // En production, on enverrait un email via MailHog ici
        return res.status(201).json({
            message: 'Password reset token generated',
            token, // En prod, ne pas renvoyer le token dans la réponse
            expires_at
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error requesting password reset',
            stacktrace: err.errors
        })
    }
}

const verifyResetToken = async (req, res) => {
    const { token } = req.params;

    const passwordReset = await PasswordReset.findOne({
        where: {
            token,
            used: false,
            expires_at: { [Op.gt]: new Date() }
        },
        include: [
            { model: User, as: 'user', attributes: ['id', 'firstname', 'lastname', 'email'] }
        ]
    });

    if (!passwordReset) {
        return res.status(400).json({ message: 'Invalid or expired token' })
    }

    return res.status(200).json({
        message: 'Token is valid',
        user: passwordReset.user
    })
}

const resetPassword = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { token, new_password } = req.body;

        const passwordReset = await PasswordReset.findOne({
            where: {
                token,
                used: false,
                expires_at: { [Op.gt]: new Date() }
            }
        });

        if (!passwordReset) {
            await transaction.rollback();
            return res.status(400).json({ message: 'Invalid or expired token' })
        }

        const user = await User.findOne({ where: { id: passwordReset.user_id } });

        if (!user) {
            await transaction.rollback();
            return res.status(404).json({ message: 'User not found' })
        }

        // Mettre à jour le mot de passe (en prod, hasher avec bcrypt)
        await user.update({ password: new_password }, { transaction });

        // Marquer le token comme utilisé
        await passwordReset.update({
            used: true,
            used_at: new Date()
        }, { transaction });

        await transaction.commit();
        return res.status(200).json({ message: 'Password successfully reset' })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error resetting password',
            stacktrace: err.errors
        })
    }
}

// ===================== TWO FACTOR AUTH =====================

const requestTwoFactorCode = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { user_id, method } = req.body;

        const user = await User.findOne({ where: { id: user_id } });

        if (!user) {
            await transaction.rollback();
            return res.status(404).json({ message: 'User not found' })
        }

        // Invalider les anciens codes non utilisés
        await TwoFactorCode.update(
            { used: true, used_at: new Date() },
            { where: { user_id, used: false }, transaction }
        );

        // Générer un code à 6 chiffres
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        const expires_at = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

        const twoFactorCode = await TwoFactorCode.create({
            user_id,
            code,
            method,
            expires_at
        }, { transaction })

        await transaction.commit();

        // En production, envoyer le code par email (MailHog) ou SMS
        return res.status(201).json({
            message: `Two-factor code sent via ${method}`,
            code, // En prod, ne pas renvoyer le code dans la réponse
            expires_at
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error generating two-factor code',
            stacktrace: err.errors
        })
    }
}

const verifyTwoFactorCode = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { user_id, code } = req.body;

        const twoFactorCode = await TwoFactorCode.findOne({
            where: {
                user_id,
                code,
                used: false,
                expires_at: { [Op.gt]: new Date() }
            }
        });

        if (!twoFactorCode) {
            await transaction.rollback();
            return res.status(400).json({ message: 'Invalid or expired code' })
        }

        await twoFactorCode.update({
            used: true,
            used_at: new Date()
        }, { transaction });

        await transaction.commit();
        return res.status(200).json({ message: 'Two-factor authentication successful' })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error verifying two-factor code',
            stacktrace: err.errors
        })
    }
}

module.exports = {
    requestPasswordReset,
    verifyResetToken,
    resetPassword,
    requestTwoFactorCode,
    verifyTwoFactorCode
}
