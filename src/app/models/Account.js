// /* jshint indent: 2 */

import Sequelize, { Model } from "sequelize";

class Account extends Model {
  static setTable(obj) {
    obj.options.define["tableName"] = "accounts";
    return obj;
  }
  static init(sequelize) {
    sequelize = this.setTable(sequelize);
    super.init(
      {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true
        },
        balance: Sequelize.DECIMAL,
        withdrawLimit: Sequelize.DECIMAL,
        accountType: Sequelize.DECIMAL,
        active: Sequelize.BOOLEAN,
        creationDate: Sequelize.DATE,
        personId:Sequelize.UUID
        
      },
      {
        sequelize
      }
    );
    return this;
  }

  static associate(models) {
    this.belongsTo(models.Person, { foreignKey: "person_id", as: "person" });
    this.hasMany(models.Transaction, { as: "transactions" });
  }
}
export default Account;