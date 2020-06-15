'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    
    try {
      await queryInterface.bulkInsert('persons', [{
        id: "0ea4ea08-9d94-4fd0-9648-9ea5c737786a",
        name: "dock",
        cpf: "00000000000",
        birth_date: new Date(1995,11,17)
      }]);
    } catch (err) {
      console.error(err)
    }
  },

  down: async (queryInterface, Sequelize) => {
    try {
      await queryInterface.sequelize.query(`DELETE FROM persons where id = '0ea4ea08-9d94-4fd0-9648-9ea5c737786a'`)
    } catch (err) {
      console.error(err)
    }
  }
};