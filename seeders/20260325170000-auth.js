'use strict';
const crypto = require('crypto');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // PasswordReset seeds
    await queryInterface.bulkInsert('PasswordReset', [
      {
        user_id: 5,
        token: crypto.randomBytes(32).toString('hex'),
        expires_at: new Date('2026-03-20T12:00:00'),
        used: true,
        used_at: new Date('2026-03-20T11:30:00'),
        createdAt: new Date('2026-03-20T11:00:00')
      },
      {
        user_id: 6,
        token: crypto.randomBytes(32).toString('hex'),
        expires_at: new Date(Date.now() + 60 * 60 * 1000),
        used: false,
        used_at: null,
        createdAt: new Date()
      }
    ], {});

    // TwoFactorCode seeds
    await queryInterface.bulkInsert('TwoFactorCode', [
      {
        user_id: 5,
        code: '482937',
        method: 'email',
        expires_at: new Date('2026-03-22T10:10:00'),
        used: true,
        used_at: new Date('2026-03-22T10:05:00'),
        createdAt: new Date('2026-03-22T10:00:00')
      },
      {
        user_id: 2,
        code: '159263',
        method: 'sms',
        expires_at: new Date(Date.now() + 10 * 60 * 1000),
        used: false,
        used_at: null,
        createdAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('TwoFactorCode', null, {});
    await queryInterface.bulkDelete('PasswordReset', null, {});
  }
};
