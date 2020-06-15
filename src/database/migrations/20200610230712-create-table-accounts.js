"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    //try {
        await queryInterface.createTable("accounts", {
          id: {
            type: Sequelize.UUID,
            allowNull: false,
            // defaultValue: Sequelize.fn('uuid_generate_v4'),
            defaultValue: Sequelize.UUIDV4,
            comment: "null",
            primaryKey: true
          },
          balance: {
            type: Sequelize.DECIMAL,
            allowNull: false,
            defaultValue: 0.00,
            comment: "null"
          },
          withdraw_limit: {
            type: Sequelize.DECIMAL,
            allowNull: false,
            comment: "null"
          },
          account_type: {
            type: Sequelize.DECIMAL,
            allowNull: false,
            defaultValue: 1,
            comment: "null"
          },
          active: {
            type: Sequelize.BOOLEAN,
            allowNull: false,
            defaultValue: true,
            comment: "null"
          },
          creation_date: {
            type: Sequelize.DATE,
            allowNull: true,
            comment: "null",
            defaultValue: Sequelize.NOW
          },
          person_id: {
            type: Sequelize.UUID,
            allowNull: false,
            comment: "null",
            references: {
              model: "persons",
              key: "id"
            }
          },
        })
        if(process.env.NODE_ENV != `test`){
          await queryInterface.sequelize.query(
            "CREATE INDEX idx_account ON accounts USING BTREE(id);"
          ),
          await queryInterface.sequelize.query(
            "CREATE INDEX idx_account_person ON accounts USING BTREE(person_id)"
          );
        }
        
      return Promise.resolve();
    // } catch (e) {
    //   Promise.reject(e);
    // }
  },

  down: async (queryInterface, Sequelize) => {
    try {
      await queryInterface.dropTable("accounts");
      return Promise.resolve();
    } catch (e) {
      return Promise.reject(e);
    }
  }
};
