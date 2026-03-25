'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Contrat', [
      {
        reference: 'CTR-2025-0001',
        type: 'tous_risques',
        insured_id: 5,
        vehicle_registration: 'AB-123-CD',
        franchise_amount: 500.00,
        start_date: '2025-01-01',
        end_date: '2026-01-01',
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        reference: 'CTR-2025-0002',
        type: 'responsabilite_civile',
        insured_id: 6,
        vehicle_registration: 'EF-456-GH',
        franchise_amount: 300.00,
        start_date: '2025-06-01',
        end_date: '2026-06-01',
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Contrat', null, {})
  }
};
