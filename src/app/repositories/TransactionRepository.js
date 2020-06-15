import Transaction from "../models/Transaction";

import { Op } from 'sequelize';
class TransactionRepository {

  async listTransaction(pageSize, page, condition) {
    const transactions = await Transaction.findAndCountAll({
      limit: pageSize,
      offset: (page - 1) * pageSize,
      order: ["transaction_date"],
      where: { [Op.or]: [condition] },
      attributes:{exclude: ['AccountId','account_id']}

    });
    return (transactions);
  }

  async getTransaction(id) {
    const transaction = await Transaction.findOne({
      where: { id },
    });
    return transaction
  }

  async saveTransaction(TransactionToSave) {
    const transaction = await Transaction.create(TransactionToSave);
    return transaction;
  }
}

export default new TransactionRepository();

