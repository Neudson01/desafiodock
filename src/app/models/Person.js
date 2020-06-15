// /* jshint indent: 2 */
import Sequelize, { Model } from "sequelize";

class Person extends Model {
  static setTable(obj) {
    obj.options.define["tableName"] = "persons";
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
        name: Sequelize.TEXT,
        cpf: Sequelize.TEXT,
        birthDate: Sequelize.DATE,
      },
      {
        sequelize
      }
    );
    return this;
  }

  static associate(models) {
    this.hasMany(models.Account, { as: "accounts" });
  }
}
export default Person;
