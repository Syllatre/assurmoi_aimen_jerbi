'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Sinistre', [
      {
        reference: 'SIN-2026-0001',
        contrat_id: 1,
        vehicle_registration: 'AB-123-CD',
        driver_firstname: 'Jean',
        driver_lastname: 'Durand',
        driver_is_insured: true,
        call_datetime: new Date('2026-03-20T09:00:00'),
        accident_datetime: new Date('2026-03-20T08:30:00'),
        context: 'Collision arriere sur le boulevard Haussmann. Le vehicule de devant a freine brusquement.',
        liability_engaged: true,
        liability_percentage: 100,
        status: 'valide',
        insured_id: 5,
        created_by: 4,
        validated_by: 2,
        validated_at: new Date('2026-03-20T14:00:00'),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        reference: 'SIN-2026-0002',
        contrat_id: 2,
        vehicle_registration: 'EF-456-GH',
        driver_firstname: 'Claire',
        driver_lastname: 'Moreau',
        driver_is_insured: true,
        call_datetime: new Date('2026-03-22T11:00:00'),
        accident_datetime: new Date('2026-03-22T10:15:00'),
        context: 'Accrochage sur parking souterrain avec un vehicule en marche arriere.',
        liability_engaged: false,
        liability_percentage: 0,
        status: 'en_attente_validation',
        insured_id: 6,
        created_by: 4,
        validated_by: null,
        validated_at: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Sinistre', null, {})
  }
};
