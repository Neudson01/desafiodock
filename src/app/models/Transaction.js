import Sequelize, { Model } from "sequelize";

class Transaction extends Model {
  static setTable(obj) {
    obj.options.define["tableName"] = "transactions";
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
        value: Sequelize.DECIMAL,
        accountId: Sequelize.UUID,
        transactionDate: Sequelize.DATE
      },
      {
        sequelize
      }
    );
    return this;
  }

  static associate(models) {
    this.belongsTo(models.Account, { foreignKey: "account_id", as: "conta" });
  }
}
export default Transaction;