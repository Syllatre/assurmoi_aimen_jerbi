const { Dossier, Sinistre, User, dbInstance } = require('../models')

const getAllDossiers = async (req, res) => {
    const whereClause = {};

    if (req.query?.status) {
        whereClause.status = req.query.status;
    }

    if (req.query?.scenario) {
        whereClause.scenario = req.query.scenario;
    }

    if (req.query?.assigned_to) {
        whereClause.assigned_to = req.query.assigned_to;
    }

    const dossiers = await Dossier.findAll({
        where: whereClause,
        include: [
            {
                model: Sinistre, as: 'sinistre',
                attributes: ['id', 'reference', 'vehicle_registration', 'liability_percentage', 'status'],
                include: [
                    { model: User, as: 'assure', attributes: ['id', 'firstname', 'lastname'] }
                ]
            },
            { model: User, as: 'charge_suivi', attributes: ['id', 'firstname', 'lastname'] }
        ]
    });

    res.status(200).json({ dossiers })
}

const getDossier = async (req, res) => {
    const id = req.params.id;
    const dossier = await Dossier.findOne({
        where: { id },
        include: [
            {
                model: Sinistre, as: 'sinistre',
                include: [
                    { model: User, as: 'assure', attributes: ['id', 'firstname', 'lastname', 'email', 'phone'] },
                    { model: User, as: 'createur', attributes: ['id', 'firstname', 'lastname'] }
                ]
            },
            { model: User, as: 'charge_suivi', attributes: ['id', 'firstname', 'lastname'] }
        ]
    })

    if (!dossier) {
        return res.status(404).json({ message: 'Dossier not found' })
    }

    res.status(200).json({ dossier })
}

const createDossier = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { sinistre_id, assigned_to } = req.body

        // Verifier que le sinistre est valide
        const sinistre = await Sinistre.findOne({ where: { id: sinistre_id } });
        if (!sinistre) {
            await transaction.rollback();
            return res.status(404).json({ message: 'Sinistre not found' })
        }
        if (sinistre.status !== 'valide') {
            await transaction.rollback();
            return res.status(400).json({ message: 'Sinistre must be validated before creating a dossier' })
        }

        // Verifier qu'un dossier n'existe pas deja pour ce sinistre
        const existing = await Dossier.findOne({ where: { sinistre_id } });
        if (existing) {
            await transaction.rollback();
            return res.status(400).json({ message: 'A dossier already exists for this sinistre' })
        }

        // Generation du numero de dossier
        const count = await Dossier.count({ transaction });
        const numero_dossier = `DOS-${new Date().getFullYear()}-${String(count + 1).padStart(4, '0')}`;

        const dossier = await Dossier.create({
            numero_dossier,
            sinistre_id,
            assigned_to
        }, { transaction })

        await transaction.commit();
        return res.status(201).json({ dossier })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on dossier creation',
            stacktrace: err.errors
        })
    }
}

const advanceDossier = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const dossier_id = req.params.id;
        const updateData = { ...req.body };

        const dossier = await Dossier.findOne({ where: { id: dossier_id } });
        if (!dossier) {
            await transaction.rollback();
            return res.status(404).json({ message: 'Dossier not found' })
        }

        if (dossier.status === 'clos') {
            await transaction.rollback();
            return res.status(400).json({ message: 'Dossier is already closed' })
        }

        // Si diagnostic fourni, definir le scenario
        if (updateData.diagnostic) {
            updateData.scenario = updateData.diagnostic === 'reparable' ? 'reparable' : 'non_reparable';
        }

        // Si reglement realise, calcul du delai de garantie (48h)
        if (updateData.status === 'reglement_realise' && updateData.payment_date) {
            const paymentDate = new Date(updateData.payment_date);
            updateData.guarantee_delay_end = new Date(paymentDate.getTime() + 48 * 60 * 60 * 1000);
        }

        // Cloture du dossier
        if (updateData.status === 'clos') {
            updateData.closed_at = new Date();
        }

        await dossier.update(updateData, { transaction });

        await transaction.commit();
        return res.status(200).json({
            message: "Dossier updated",
            dossier
        })
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: 'Error on dossier advance',
            stacktrace: err.errors
        })
    }
}

const deleteDossier = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const dossier_id = req.params.id

        const status = await Dossier.destroy({
            where: { id: dossier_id },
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
            message: 'Error on dossier deletion',
            stacktrace: err.errors
        })
    }
}

module.exports = {
    getAllDossiers,
    getDossier,
    createDossier,
    advanceDossier,
    deleteDossier
}
