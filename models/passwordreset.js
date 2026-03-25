const { Model } = require('sequelize')

const PasswordReset = (dbInstance, DataTypes) => {
    class PasswordReset extends Model {
        static associate(models) {
            this.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' })
        }
    }

    PasswordReset.init(
        {
            user_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: { model: 'User', key: 'id' }
            },
            token: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            expires_at: {
                type: DataTypes.DATE,
                allowNull: false
            },
            used: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },
            used_at: {
                type: DataTypes.DATE,
                allowNull: true
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'PasswordReset',
            tableName: 'PasswordReset',
            timestamps: true,
            updatedAt: false
        }
    )

    return PasswordReset;
}

module.exports = PasswordReset
