const { Model } = require('sequelize')

const Notification = (dbInstance, DataTypes) => {
    class Notification extends Model {
        static associate(models) {
            this.belongsTo(models.User, { foreignKey: 'user_id', as: 'destinataire' })
        }
    }

    Notification.init(
        {
            user_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: { model: 'User', key: 'id' }
            },
            type: {
                type: DataTypes.ENUM(
                    'sinistre_cree',
                    'sinistre_valide',
                    'sinistre_rejete',
                    'dossier_ouvert',
                    'dossier_avance',
                    'dossier_cloture',
                    'document_uploade',
                    'document_valide',
                    'document_rejete',
                    'general'
                ),
                allowNull: false
            },
            title: {
                type: DataTypes.STRING,
                allowNull: false
            },
            message: {
                type: DataTypes.TEXT,
                allowNull: false
            },
            entity_type: {
                type: DataTypes.STRING,
                allowNull: true
            },
            entity_id: {
                type: DataTypes.INTEGER,
                allowNull: true
            },
            is_read: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },
            read_at: {
                type: DataTypes.DATE,
                allowNull: true
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'Notification',
            tableName: 'Notification',
            timestamps: true,
            updatedAt: false
        }
    )

    return Notification;
}

module.exports = Notification
