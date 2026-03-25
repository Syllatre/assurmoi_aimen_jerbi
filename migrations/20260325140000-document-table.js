'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    try {
      await queryInterface.createTable('Document', {
        id: {
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER
        },
        sinistre_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: { model: 'Sinistre', key: 'id' },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL'
        },
        dossier_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: { model: 'Dossier', key: 'id' },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL'
        },
        type: {
          type: Sequelize.ENUM('attestation_assurance', 'carte_grise', 'piece_identite', 'rapport_expert', 'facture', 'rib', 'autre'),
          allowNull: false
        },
        file_path: {
          type: Sequelize.STRING,
          allowNull: false
        },
        original_filename: {
          type: Sequelize.STRING,
          allowNull: false
        },
        validation_required: {
          type: Sequelize.BOOLEAN,
          defaultValue: false
        },
        validation_status: {
          type: Sequelize.ENUM('en_attente', 'approuve', 'rejete'),
          defaultValue: 'en_attente'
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
        uploaded_by: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: { model: 'User', key: 'id' },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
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
    await queryInterface.dropTable('Document');
  }
};
