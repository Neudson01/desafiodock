import ListTransaction from '../services/transaction/ListTransactions'

class TransactionController {
  async index(req, res) {
    try {
      const transactions = await ListTransaction.run(req.query.pageSize, req.query.page, req.params.idAccount, req.query.startDate, req.query.endDate);
      return res.json(transactions);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }

  // async indexOne(req, res) {
  //   try {
  //     const transactions = await GetTransaction.run(req.params.idTransaction);
  //     return res.json(transactions);
  //   } catch (err) {
  //     return res.status(err.status).json({ message: err.message })
  //   }
  // }
}

export default new TransactionController();
