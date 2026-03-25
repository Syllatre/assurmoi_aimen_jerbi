'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Notification', [
      {
        user_id: 2,
        type: 'sinistre_cree',
        title: 'Nouveau sinistre déclaré',
        message: 'Le sinistre SIN-2026-0001 a été déclaré par le chargé de clientèle et attend votre validation.',
        entity_type: 'Sinistre',
        entity_id: 1,
        is_read: true,
        read_at: new Date('2026-03-16T09:00:00'),
        createdAt: new Date('2026-03-15T09:30:00')
      },
      {
        user_id: 4,
        type: 'sinistre_valide',
        title: 'Sinistre validé',
        message: 'Votre sinistre SIN-2026-0001 a été validé par le gestionnaire.',
        entity_type: 'Sinistre',
        entity_id: 1,
        is_read: true,
        read_at: new Date('2026-03-16T11:00:00'),
        createdAt: new Date('2026-03-16T10:00:00')
      },
      {
        user_id: 5,
        type: 'dossier_ouvert',
        title: 'Nouveau dossier ouvert',
        message: 'Le dossier DOS-2026-0001 a été ouvert pour le sinistre SIN-2026-0001.',
        entity_type: 'Dossier',
        entity_id: 1,
        is_read: false,
        read_at: null,
        createdAt: new Date('2026-03-16T10:15:00')
      },
      {
        user_id: 2,
        type: 'document_uploade',
        title: 'Nouveau document uploadé',
        message: 'L\'assuré a uploadé une attestation d\'assurance qui nécessite votre validation.',
        entity_type: 'Document',
        entity_id: 1,
        is_read: true,
        read_at: new Date('2026-03-20T14:30:00'),
        createdAt: new Date('2026-03-20T14:00:00')
      },
      {
        user_id: 2,
        type: 'sinistre_cree',
        title: 'Nouveau sinistre déclaré',
        message: 'Le sinistre SIN-2026-0002 a été déclaré et attend votre validation.',
        entity_type: 'Sinistre',
        entity_id: 2,
        is_read: false,
        read_at: null,
        createdAt: new Date('2026-03-22T14:00:00')
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Notification', null, {})
  }
};
