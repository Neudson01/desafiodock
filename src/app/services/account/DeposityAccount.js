import Account from '../../repositories/AccountRepository'
import HandleError from '../../utils/HandleErrors'
import FormatNumber from '../../utils/FormatNumber'
import CreateTransaction from '../transaction/CreateTransaction'

class DeposityAccountService {
  async run(request, accountId) {
    try {
      var deposity = request.deposity
      const account = await Account.getAccount({id: accountId, active: true});
      if (!account) {
        const error = HandleError.run(400, "Account not Found");
        throw error
      }
      if (deposity<= 0){
        const error = HandleError.run(400, "You can't deposity a value lower or equal to 0");
        throw error
      }
      await CreateTransaction.run({accountId: account.dataValues.id, value: deposity})

      var accountBalanceUpdated= {...account.dataValues}
      accountBalanceUpdated.balance= FormatNumber(Number(accountBalanceUpdated.balance) + deposity)

      var accountUpdated = await Account.updateAccount({ accountOld: account,accountNew: accountBalanceUpdated });
      delete accountUpdated.dataValues.PersonId
      delete accountUpdated.dataValues.person_id
      return (accountUpdated);
    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to deposity";
      throw HandleError.run(err.status, err.message)
    }

  }
}
export default new DeposityAccountService();