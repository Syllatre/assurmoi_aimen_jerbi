'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('ActionLog', [
      {
        entity_type: 'Sinistre',
        entity_id: 1,
        action: 'create',
        description: 'Création du sinistre SIN-2026-0001 suite à appel client',
        user_id: 4,
        createdAt: new Date('2026-03-15T09:30:00')
      },
      {
        entity_type: 'Sinistre',
        entity_id: 1,
        action: 'validate',
        description: 'Validation du sinistre SIN-2026-0001 par le gestionnaire',
        user_id: 2,
        createdAt: new Date('2026-03-16T10:00:00')
      },
      {
        entity_type: 'Dossier',
        entity_id: 1,
        action: 'create',
        description: 'Ouverture du dossier DOS-2026-0001 pour le sinistre SIN-2026-0001',
        user_id: 2,
        createdAt: new Date('2026-03-16T10:15:00')
      },
      {
        entity_type: 'Document',
        entity_id: 1,
        action: 'validate',
        description: 'Validation de l\'attestation d\'assurance par le gestionnaire',
        user_id: 2,
        createdAt: new Date('2026-03-20T15:00:00')
      },
      {
        entity_type: 'Dossier',
        entity_id: 1,
        action: 'advance',
        description: 'Avancement du dossier DOS-2026-0001 vers expertise_planifiee',
        user_id: 2,
        createdAt: new Date('2026-03-20T16:00:00')
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('ActionLog', null, {})
  }
};
