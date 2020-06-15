import Account from '../../repositories/AccountRepository'
import HandleError from '../../utils/HandleErrors'
import FormatNumber from '../../utils/FormatNumber'
import CreateTransaction from '../transaction/CreateTransaction'

class CreateAccountService {
  async run(request) {
    try {
      request.withdrawLimit = FormatNumber(request.withdrawLimit)
      request.creationDate= new Date()  
      const account = await Account.saveAccount (request)

      if(request.balance){
        await CreateTransaction.run({accountId: account.dataValues.id, value: Number(request.balance)})
      }
      return (account)

    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to save Account";
      throw HandleError.run(err.status, err.message)
    }
  }
}
export default new CreateAccountService();