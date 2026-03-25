'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('User', [
      {
        username: 'admin1',
        password: 'MotDeP@ss123',
        firstname: 'Marie',
        lastname: 'Dupont',
        email: 'marie.dupont@assurmoi.fr',
        phone: '0601020304',
        role: 'admin',
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: 'gest1',
        password: 'MotDeP@ss123',
        firstname: 'Pierre',
        lastname: 'Martin',
        email: 'pierre.martin@assurmoi.fr',
        phone: '0605060708',
        role: 'gestionnaire',
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: 'suivi1',
        password: 'MotDeP@ss123',
        firstname: 'Sophie',
        lastname: 'Bernard',
        email: 'sophie.bernard@assurmoi.fr',
        phone: '0609101112',
        role: 'charge_suivi',
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: 'client1',
        password: 'MotDeP@ss123',
        firstname: 'Lucas',
        lastname: 'Petit',
        email: 'lucas.petit@assurmoi.fr',
        phone: '0613141516',
        role: 'charge_clientele',
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: 'assure1',
        password: 'MotDeP@ss123',
        firstname: 'Jean',
        lastname: 'Durand',
        email: 'jean.durand@email.fr',
        phone: '0617181920',
        role: 'assure',
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: 'assure2',
        password: 'MotDeP@ss123',
        firstname: 'Claire',
        lastname: 'Moreau',
        email: 'claire.moreau@email.fr',
        phone: '0621222324',
        role: 'assure',
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {})
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('User', null, {})
  }
};
