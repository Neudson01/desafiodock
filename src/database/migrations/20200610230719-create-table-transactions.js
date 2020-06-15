"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // try {
        await queryInterface.createTable("transactions", {
          id: {
            type: Sequelize.UUID,
            allowNull: false,
            //defaultValue: Sequelize.fn('uuid_generate_v4'),
            defaultValue: Sequelize.UUIDV4,
            comment: "null",
            primaryKey: true
          },
          value: {
            type: Sequelize.DECIMAL,
            allowNull: false,
            comment: "null"
          },
          transaction_date: {
            type: Sequelize.DATE,
            allowNull: false,
            comment: "null",
            defaultValue: Sequelize.NOW
          },
          account_id: {
            type: Sequelize.UUID,
            allowNull: false,
            comment: "null",
            references: {
              model: "accounts",
              key: "id"
            }
          },
        })
        if(process.env.NODE_ENV != `test`){
          await queryInterface.sequelize.query(
            "CREATE INDEX idx_transaction ON transactions USING BTREE(id);"
          ),
          await queryInterface.sequelize.query(
            "CREATE INDEX idx_transaction_account ON transactions USING BTREE(account_id)"
          );
        }
      return Promise.resolve();
    // } catch (e) {
    //   Promise.reject(e);
    // }
  },

  down: async (queryInterface, Sequelize) => {
    try {
      await queryInterface.dropTable("transactions");
      return Promise.resolve();
    } catch (e) {
      return Promise.reject(e);
    }
  }
};
