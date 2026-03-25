'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    try {
      await queryInterface.addColumn('User', 'phone', {
        type: Sequelize.STRING,
        allowNull: true
      }, { transaction });

      await queryInterface.addColumn('User', 'role', {
        type: Sequelize.ENUM('admin', 'gestionnaire', 'charge_suivi', 'charge_clientele', 'assure'),
        allowNull: false,
        defaultValue: 'assure'
      }, { transaction });

      await queryInterface.addColumn('User', 'is_active', {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      }, { transaction });

      await queryInterface.addColumn('User', 'createdAt', {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }, { transaction });

      await queryInterface.addColumn('User', 'updatedAt', {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }, { transaction });

      await transaction.commit();
    } catch(err) {
      await transaction.rollback();
      throw err;
    }
  },

  async down (queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    try {
      await queryInterface.removeColumn('User', 'phone', { transaction });
      await queryInterface.removeColumn('User', 'role', { transaction });
      await queryInterface.removeColumn('User', 'is_active', { transaction });
      await queryInterface.removeColumn('User', 'createdAt', { transaction });
      await queryInterface.removeColumn('User', 'updatedAt', { transaction });
      await transaction.commit();
    } catch(err) {
      await transaction.rollback();
      throw err;
    }
  }
};
