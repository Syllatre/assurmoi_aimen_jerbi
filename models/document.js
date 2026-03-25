const { Model } = require('sequelize')

const Document = (dbInstance, DataTypes) => {
    class Document extends Model {
        static associate(models) {
            this.belongsTo(models.Sinistre, { foreignKey: 'sinistre_id', as: 'sinistre' })
            this.belongsTo(models.Dossier, { foreignKey: 'dossier_id', as: 'dossier' })
            this.belongsTo(models.User, { foreignKey: 'validated_by', as: 'validateur' })
            this.belongsTo(models.User, { foreignKey: 'uploaded_by', as: 'uploadeur' })
        }
    }

    Document.init(
        {
            sinistre_id: {
                type: DataTypes.INTEGER,
                allowNull: true,
                references: { model: 'Sinistre', key: 'id' }
            },
            dossier_id: {
                type: DataTypes.INTEGER,
                allowNull: true,
                references: { model: 'Dossier', key: 'id' }
            },
            type: {
                type: DataTypes.ENUM('attestation_assurance', 'carte_grise', 'piece_identite', 'rapport_expert', 'facture', 'rib', 'autre'),
                allowNull: false
            },
            file_path: {
                type: DataTypes.STRING,
                allowNull: false
            },
            original_filename: {
                type: DataTypes.STRING,
                allowNull: false
            },
            validation_required: {
                type: DataTypes.BOOLEAN,
                defaultValue: false
            },
            validation_status: {
                type: DataTypes.ENUM('en_attente', 'approuve', 'rejete'),
                defaultValue: 'en_attente'
            },
            validated_by: {
                type: DataTypes.INTEGER,
                allowNull: true,
                references: { model: 'User', key: 'id' }
            },
            validated_at: {
                type: DataTypes.DATE,
                allowNull: true
            },
            uploaded_by: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: { model: 'User', key: 'id' }
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'Document',
            tableName: 'Document',
            timestamps: true
        }
    )

    return Document;
}

module.exports = Document
