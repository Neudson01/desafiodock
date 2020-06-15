"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // try {
        //await queryInterface.sequelize.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`)
        await queryInterface.createTable("persons", {
          id: {
            type: Sequelize.UUID,
            allowNull: false,
            // defaultValue: Sequelize.fn('uuid_generate_v4'),
            defaultValue: Sequelize.UUIDV4,
            comment: "null",
            primaryKey: true
          },
          name: {
            type: Sequelize.TEXT,
            allowNull: false,
            comment: "null"
          },
          cpf: {
            type: Sequelize.TEXT,
            allowNull: false,
            comment: "null",
            unique: true
          },
          birth_date: {
            type: Sequelize.DATE,
            allowNull: false,
            comment: "null",
          },
        })
        if(process.env.NODE_ENV != `test`){
          await queryInterface.sequelize.query(
            "CREATE INDEX idx_person_id ON persons USING BTREE (id)"
          )
        await queryInterface.sequelize.query(
          "CREATE INDEX idx_person_nome ON persons USING BTREE (name)"
        );
        }
       
      return Promise.resolve();
    // } catch (e) {
      // console.error(e)
      // return Promise.reject(e);
    //}
  },

  down: async (queryInterface, Sequelize) => {
    try {
      await queryInterface.dropTable("persons");
      return Promise.resolve();
    } catch (e) {
      console.error(e)
      return Promise.reject();
    }
  }
};
