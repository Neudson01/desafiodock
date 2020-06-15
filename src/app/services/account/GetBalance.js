import Account from '../../repositories/AccountRepository'
import HandleError from '../../utils/HandleErrors'

class GetBalanceService {
  async run(request) {
    try {
      const account = await Account.getAccount({id: request});
      if (!account) {
        const error = HandleError.run(400, "Account not Found");
        throw error
      }
      // return ({message: `Your balance is: R$ ${account.dataValues.balance}`});
      return ({balance: account.dataValues.balance});

    
    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to get account balance";
      throw HandleError.run(err.status, err.message)
    }
  }
}
export default new GetBalanceService();