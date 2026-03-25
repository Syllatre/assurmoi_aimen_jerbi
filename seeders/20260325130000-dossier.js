'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Dossier', [
      {
        numero_dossier: 'DOS-2026-0001',
        sinistre_id: 1,
        status: 'expertise_planifiee',
        scenario: null,
        assigned_to: 3,
        expertise_planned_date: new Date('2026-03-28T10:00:00'),
        expertise_effective_date: null,
        expertise_return_date: null,
        diagnostic: null,
        intervention_planned_date: null,
        vehicle_pickup_planned_date: null,
        vehicle_pickup_effective_date: null,
        intervention_start_datetime: null,
        intervention_end_date: null,
        restitution_planned_date: null,
        restitution_effective_date: null,
        invoice_received_date: null,
        franchise_deduction: null,
        payment_date: null,
        indemnisation_estimate: null,
        client_approval: null,
        vehicle_pickup_s2_planned_date: null,
        vehicle_pickup_s2_effective_date: null,
        indemnisation_date: null,
        third_party_invoice_paid: false,
        guarantee_delay_end: null,
        closed_at: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Dossier', null, {})
  }
};
