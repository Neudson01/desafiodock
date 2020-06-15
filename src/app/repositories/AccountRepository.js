import Account from "../models/Account";
import Transaction from "../models/Transaction";

import { Op } from 'sequelize';
class AccountRepository {

  // async listAccount(pageSize, page, condition) {
  //   const accounts = await Account.findAndCountAll({
  //     limit: pageSize,
  //     offset: (page - 1) * pageSize,
  //     order: ["name"],
  //     where: { [Op.or]: [condition] },
  //   });
  //   return (accounts);
  // }

  async getAccount(condition) {
    const account = await Account.findOne({
      where: condition,
      attributes:{exclude: ['PersonId','person_id']}
    });
    return account
  }

  async saveAccount(AccountToSave) {
    const account = await Account.create(AccountToSave);
    return account;
  }

  async updateAccount({ accountOld, accountNew }) {
    await accountOld.update(accountNew)
    const account = await accountOld.reload();
    return (account);
  }

   async deleteAccount(condition) {
    await Account.update({ active: false }, { where: condition });
    return ({ message: "Account blocked successfully" });
  }
}

export default new AccountRepository();

