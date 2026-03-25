'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Document', [
      {
        sinistre_id: 1,
        dossier_id: null,
        type: 'attestation_assurance',
        file_path: '/uploads/docs/att_001.pdf',
        original_filename: 'attestation_durand.pdf',
        validation_required: true,
        validation_status: 'approuve',
        validated_by: 2,
        validated_at: new Date('2026-03-20T15:00:00'),
        uploaded_by: 4,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        sinistre_id: 1,
        dossier_id: null,
        type: 'carte_grise',
        file_path: '/uploads/docs/cg_001.pdf',
        original_filename: 'carte_grise_durand.pdf',
        validation_required: false,
        validation_status: 'en_attente',
        validated_by: null,
        validated_at: null,
        uploaded_by: 4,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        sinistre_id: 1,
        dossier_id: null,
        type: 'piece_identite',
        file_path: '/uploads/docs/id_001.pdf',
        original_filename: 'cni_durand.pdf',
        validation_required: false,
        validation_status: 'en_attente',
        validated_by: null,
        validated_at: null,
        uploaded_by: 4,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Document', null, {})
  }
};
