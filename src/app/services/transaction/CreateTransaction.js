import Transaction from '../../repositories/TransactionRepository'
import HandleError from '../../utils/HandleErrors'
import { date } from 'yup'


class CreateTransactionService {
  async run(request) {
    try {
      request.transactionDate= new Date()
      const transaction = await Transaction.saveTransaction (request)
      return (transaction)

    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to perform transaction";
      throw HandleError.run(err.status, err.message)
    }
  }
}
export default new CreateTransactionService();