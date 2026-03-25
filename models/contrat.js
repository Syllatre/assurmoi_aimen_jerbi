const { Model } = require('sequelize')

const Contrat = (dbInstance, DataTypes) => {
    class Contrat extends Model {
        static associate(models) {
            this.belongsTo(models.User, { foreignKey: 'insured_id', as: 'assure' })
            this.hasMany(models.Sinistre, { foreignKey: 'contrat_id', as: 'sinistres' })
        }
    }

    Contrat.init(
        {
            reference: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            type: {
                type: DataTypes.STRING,
                allowNull: false
            },
            insured_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'User',
                    key: 'id'
                }
            },
            vehicle_registration: {
                type: DataTypes.STRING,
                allowNull: false
            },
            franchise_amount: {
                type: DataTypes.DECIMAL(10, 2),
                defaultValue: 0
            },
            start_date: {
                type: DataTypes.DATEONLY,
                allowNull: false
            },
            end_date: {
                type: DataTypes.DATEONLY,
                allowNull: false
            },
            is_active: {
                type: DataTypes.BOOLEAN,
                defaultValue: true
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'Contrat',
            tableName: 'Contrat',
            timestamps: true
        }
    )

    return Contrat;
}

module.exports = Contrat
