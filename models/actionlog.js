const { Model } = require('sequelize')

const ActionLog = (dbInstance, DataTypes) => {
    class ActionLog extends Model {
        static associate(models) {
            this.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' })
        }
    }

    ActionLog.init(
        {
            entity_type: {
                type: DataTypes.STRING,
                allowNull: false
            },
            entity_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            action: {
                type: DataTypes.STRING,
                allowNull: false
            },
            description: {
                type: DataTypes.TEXT,
                allowNull: true
            },
            user_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: { model: 'User', key: 'id' }
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'ActionLog',
            tableName: 'ActionLog',
            timestamps: true,
            updatedAt: false
        }
    )

    return ActionLog;
}

module.exports = ActionLog
