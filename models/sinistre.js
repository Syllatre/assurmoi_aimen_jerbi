const { Model } = require('sequelize')

const Sinistre = (dbInstance, DataTypes) => {
    class Sinistre extends Model {
        static associate(models) {
            this.belongsTo(models.Contrat, { foreignKey: 'contrat_id', as: 'contrat' })
            this.belongsTo(models.User, { foreignKey: 'insured_id', as: 'assure' })
            this.belongsTo(models.User, { foreignKey: 'created_by', as: 'createur' })
            this.belongsTo(models.User, { foreignKey: 'validated_by', as: 'validateur' })
            this.hasOne(models.Dossier, { foreignKey: 'sinistre_id', as: 'dossier' })
            this.hasMany(models.Document, { foreignKey: 'sinistre_id', as: 'documents' })
        }
    }

    Sinistre.init(
        {
            reference: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            contrat_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: { model: 'Contrat', key: 'id' }
            },
            vehicle_registration: {
                type: DataTypes.STRING,
                allowNull: false
            },
            driver_firstname: {
                type: DataTypes.STRING,
                allowNull: false
            },
            driver_lastname: {
                type: DataTypes.STRING,
                allowNull: false
            },
            driver_is_insured: {
                type: DataTypes.BOOLEAN,
                allowNull: false
            },
            call_datetime: {
                type: DataTypes.DATE,
                allowNull: false
            },
            accident_datetime: {
                type: DataTypes.DATE,
                allowNull: false
            },
            context: {
                type: DataTypes.TEXT,
                allowNull: false
            },
            liability_engaged: {
                type: DataTypes.BOOLEAN,
                allowNull: false
            },
            liability_percentage: {
                type: DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0
            },
            status: {
                type: DataTypes.ENUM('brouillon', 'en_attente_documents', 'en_attente_validation', 'valide', 'rejete'),
                allowNull: false,
                defaultValue: 'brouillon'
            },
            insured_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: { model: 'User', key: 'id' }
            },
            created_by: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: { model: 'User', key: 'id' }
            },
            validated_by: {
                type: DataTypes.INTEGER,
                allowNull: true,
                references: { model: 'User', key: 'id' }
            },
            validated_at: {
                type: DataTypes.DATE,
                allowNull: true
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'Sinistre',
            tableName: 'Sinistre',
            timestamps: true
        }
    )

    return Sinistre;
}

module.exports = Sinistre
