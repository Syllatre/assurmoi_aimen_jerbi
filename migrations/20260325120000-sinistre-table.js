'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    try {
      await queryInterface.createTable('Sinistre', {
        id: {
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER
        },
        reference: {
          type: Sequelize.STRING,
          allowNull: false,
          unique: true
        },
        contrat_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: { model: 'Contrat', key: 'id' },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },
        vehicle_registration: {
          type: Sequelize.STRING,
          allowNull: false
        },
        driver_firstname: {
          type: Sequelize.STRING,
          allowNull: false
        },
        driver_lastname: {
          type: Sequelize.STRING,
          allowNull: false
        },
        driver_is_insured: {
          type: Sequelize.BOOLEAN,
          allowNull: false
        },
        call_datetime: {
          type: Sequelize.DATE,
          allowNull: false
        },
        accident_datetime: {
          type: Sequelize.DATE,
          allowNull: false
        },
        context: {
          type: Sequelize.TEXT,
          allowNull: false
        },
        liability_engaged: {
          type: Sequelize.BOOLEAN,
          allowNull: false
        },
        liability_percentage: {
          type: Sequelize.INTEGER,
          allowNull: false,
          defaultValue: 0
        },
        status: {
          type: Sequelize.ENUM('brouillon', 'en_attente_documents', 'en_attente_validation', 'valide', 'rejete'),
          allowNull: false,
          defaultValue: 'brouillon'
        },
        insured_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: { model: 'User', key: 'id' },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },
        created_by: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: { model: 'User', key: 'id' },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },
        validated_by: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: { model: 'User', key: 'id' },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL'
        },
        validated_at: {
          type: Sequelize.DATE,
          allowNull: true
        },
        createdAt: {
          allowNull: false,
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        },
        updatedAt: {
          allowNull: false,
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
        }
      }, { transaction });

      await transaction.commit();
    } catch(err) {
      await transaction.rollback();
      throw err;
    }
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Sinistre');
  }
};
