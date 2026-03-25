const { Model } = require('sequelize')

const User = (dbInstance, DataTypes) => {
    class User extends Model {
        static associate(models) {
            this.hasMany(models.Contrat, { foreignKey: 'insured_id', as: 'contrats' })
            this.hasMany(models.Sinistre, { foreignKey: 'insured_id', as: 'sinistres' })
            this.hasMany(models.Sinistre, { foreignKey: 'created_by', as: 'sinistres_crees' })
            this.hasMany(models.Dossier, { foreignKey: 'assigned_to', as: 'dossiers_assignes' })
            this.hasMany(models.ActionLog, { foreignKey: 'user_id', as: 'actions' })
            this.hasMany(models.Notification, { foreignKey: 'user_id', as: 'notifications' })
            this.hasMany(models.PasswordReset, { foreignKey: 'user_id', as: 'password_resets' })
            this.hasMany(models.TwoFactorCode, { foreignKey: 'user_id', as: 'two_factor_codes' })
        }
    }

    User.init(
        {
            username: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false
            },
            firstname: {
                type: DataTypes.STRING,
                allowNull: true
            },
            lastname: {
                type: DataTypes.STRING,
                allowNull: true
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            phone: {
                type: DataTypes.STRING,
                allowNull: true
            },
            role: {
                type: DataTypes.ENUM('admin', 'gestionnaire', 'charge_suivi', 'charge_clientele', 'assure'),
                allowNull: false
            },
            is_active: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: true
            }
        },
        {
            sequelize: dbInstance,
            modelName: 'User',
            tableName: 'User',
            timestamps: true
        }
    )

    return User;
}

module.exports = User