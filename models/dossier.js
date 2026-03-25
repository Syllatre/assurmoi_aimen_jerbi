const { Model } = require('sequelize')

const Dossier = (dbInstance, DataTypes) => {
    class Dossier extends Model {
        static associate(models) {
            this.belongsTo(models.Sinistre, { foreignKey: 'sinistre_id', as: 'sinistre' })
            this.belongsTo(models.User, { foreignKey: 'assigned_to', as: 'charge_suivi' })
            this.hasMany(models.Document, { foreignKey: 'dossier_id', as: 'documents' })
        }
    }

    Dossier.init(
        {
            numero_dossier: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            sinistre_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                unique: true,
                references: { model: 'Sinistre', key: 'id' }
            },
            status: {
                type: DataTypes.ENUM(
                    'initialise',
                    'demande_expertise',
                    'expertise_planifiee',
                    'expertise_realisee',
                    'intervention_a_planifier',
                    'intervention_planifiee',
                    'prise_en_charge_a_planifier',
                    'prise_en_charge_planifiee',
                    'prise_en_charge_realisee',
                    'intervention_en_cours',
                    'restitution_a_planifier',
                    'restitution_en_cours',
                    'vehicule_restitue',
                    'en_attente_facture',
                    'en_attente_reglement',
                    'reglement_realise',
                    'estimation_indemnisation',
                    'en_attente_approbation_client',
                    'indemnisation_acceptee',
                    'indemnisation_en_attente_reglement',
                    'refacturation_tiers',
                    'clos'
                ),
                allowNull: false,
                defaultValue: 'initialise'
            },
            scenario: {
                type: DataTypes.ENUM('reparable', 'non_reparable'),
                allowNull: true
            },
            assigned_to: {
                type: DataTypes.INTEGER,
                allowNull: true,
                references: { model: 'User', key: 'id' }
            },

            // Phase expertise
            expertise_planned_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            expertise_effective_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            expertise_return_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            diagnostic: {
                type: DataTypes.ENUM('reparable', 'non_reparable'),
                allowNull: true
            },

            // Scenario 1 - Vehicule reparable
            intervention_planned_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            vehicle_pickup_planned_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            vehicle_pickup_effective_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            intervention_start_datetime: {
                type: DataTypes.DATE,
                allowNull: true
            },
            intervention_end_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            restitution_planned_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            restitution_effective_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            invoice_received_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            franchise_deduction: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: true
            },
            payment_date: {
                type: DataTypes.DATE,
                allowNull: true
            },

            // Scenario 2 - Vehicule non reparable
            indemnisation_estimate: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: true
            },
            client_approval: {
                type: DataTypes.BOOLEAN,
                allowNull: true
            },
            vehicle_pickup_s2_planned_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            vehicle_pickup_s2_effective_date: {
                type: DataTypes.DATE,
                allowNull: true
            },
            indemnisation_date: {
                type: DataTypes.DATE,
                allowNull: true
            },

            // Cloture
            third_party_invoice_paid: {
                type: DataTypes.BOOLEAN,
                defaultValue: false
            },
            guarantee_delay_end: {
                type: DataTypes.DATE,
                allowNull: true
            },
            closed_at: {
                type: DataTypes.DATE,
                allowNull: true
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'Dossier',
            tableName: 'Dossier',
            timestamps: true
        }
    )

    return Dossier;
}

module.exports = Dossier
