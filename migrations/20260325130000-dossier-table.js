'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    try {
      await queryInterface.createTable('Dossier', {
        id: {
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER
        },
        numero_dossier: {
          type: Sequelize.STRING,
          allowNull: false,
          unique: true
        },
        sinistre_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          unique: true,
          references: { model: 'Sinistre', key: 'id' },
          onUpdate: 'CASCADE',
          onDelete: 'RESTRICT'
        },
        status: {
          type: Sequelize.ENUM(
            'initialise', 'demande_expertise', 'expertise_planifiee', 'expertise_realisee',
            'intervention_a_planifier', 'intervention_planifiee',
            'prise_en_charge_a_planifier', 'prise_en_charge_planifiee', 'prise_en_charge_realisee',
            'intervention_en_cours', 'restitution_a_planifier', 'restitution_en_cours',
            'vehicule_restitue', 'en_attente_facture', 'en_attente_reglement', 'reglement_realise',
            'estimation_indemnisation', 'en_attente_approbation_client',
            'indemnisation_acceptee', 'indemnisation_en_attente_reglement',
            'refacturation_tiers', 'clos'
          ),
          allowNull: false,
          defaultValue: 'initialise'
        },
        scenario: {
          type: Sequelize.ENUM('reparable', 'non_reparable'),
          allowNull: true
        },
        assigned_to: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: { model: 'User', key: 'id' },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL'
        },

        // Phase expertise
        expertise_planned_date: { type: Sequelize.DATE, allowNull: true },
        expertise_effective_date: { type: Sequelize.DATE, allowNull: true },
        expertise_return_date: { type: Sequelize.DATE, allowNull: true },
        diagnostic: {
          type: Sequelize.ENUM('reparable', 'non_reparable'),
          allowNull: true
        },

        // Scenario 1 - Vehicule reparable
        intervention_planned_date: { type: Sequelize.DATE, allowNull: true },
        vehicle_pickup_planned_date: { type: Sequelize.DATE, allowNull: true },
        vehicle_pickup_effective_date: { type: Sequelize.DATE, allowNull: true },
        intervention_start_datetime: { type: Sequelize.DATE, allowNull: true },
        intervention_end_date: { type: Sequelize.DATE, allowNull: true },
        restitution_planned_date: { type: Sequelize.DATE, allowNull: true },
        restitution_effective_date: { type: Sequelize.DATE, allowNull: true },
        invoice_received_date: { type: Sequelize.DATE, allowNull: true },
        franchise_deduction: { type: Sequelize.DECIMAL(10, 2), allowNull: true },
        payment_date: { type: Sequelize.DATE, allowNull: true },

        // Scenario 2 - Vehicule non reparable
        indemnisation_estimate: { type: Sequelize.DECIMAL(10, 2), allowNull: true },
        client_approval: { type: Sequelize.BOOLEAN, allowNull: true },
        vehicle_pickup_s2_planned_date: { type: Sequelize.DATE, allowNull: true },
        vehicle_pickup_s2_effective_date: { type: Sequelize.DATE, allowNull: true },
        indemnisation_date: { type: Sequelize.DATE, allowNull: true },

        // Cloture
        third_party_invoice_paid: { type: Sequelize.BOOLEAN, defaultValue: false },
        guarantee_delay_end: { type: Sequelize.DATE, allowNull: true },
        closed_at: { type: Sequelize.DATE, allowNull: true },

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
    await queryInterface.dropTable('Dossier');
  }
};
