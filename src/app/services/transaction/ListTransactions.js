import Transaction from '../../repositories/TransactionRepository'
import { Op } from 'sequelize';
import HandleError from '../../utils/HandleErrors'

class ListTransactionsService {
  async run(pageSize, page, accountId, startDate, endDate) {
    try {
      var condition = {}
      if(startDate && endDate){
        var startDateForm = startDate.split('-')
        var endDateForm = endDate.split('-')
         startDateForm =  new Date (Number(startDateForm[0]), Number(startDateForm[1] -1), Number(startDateForm[2], Number(0), Number(0)))
         endDateForm =   new Date (Number(endDateForm[0]), Number(endDateForm[1] -1), Number(endDateForm[2]), Number(23), Number(59))
         condition.transaction_date = { [Op.between]: [startDateForm,endDateForm] } 
      }
      condition.accountId= accountId
      page = page || 1
      pageSize = pageSize || 10
      const transactions = await Transaction.listTransaction(pageSize, page, condition)

      return (transactions)
    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to list Transaction"
      throw HandleError.run(err.status, err.message)
    }
  }
}
export default new ListTransactionsService();