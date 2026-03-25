const { Model } = require('sequelize')

const TwoFactorCode = (dbInstance, DataTypes) => {
    class TwoFactorCode extends Model {
        static associate(models) {
            this.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' })
        }
    }

    TwoFactorCode.init(
        {
            user_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: { model: 'User', key: 'id' }
            },
            code: {
                type: DataTypes.STRING,
                allowNull: false
            },
            method: {
                type: DataTypes.ENUM('email', 'sms'),
                allowNull: false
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
            modelName: 'TwoFactorCode',
            tableName: 'TwoFactorCode',
            timestamps: true,
            updatedAt: false
        }
    )

    return TwoFactorCode;
}

module.exports = TwoFactorCode
