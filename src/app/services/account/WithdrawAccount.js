import Account from '../../repositories/AccountRepository'
import HandleError from '../../utils/HandleErrors'
import FormatNumber from '../../utils/FormatNumber'
import CreateTransaction from '../transaction/CreateTransaction'

class WithdrawAccountService {
  async run(request, accountId) {
    try {
      
      var withdraw = FormatNumber(request.withdraw)
      const account = await Account.getAccount({id:accountId});
      if (!account) {
        const error = HandleError.run(400, "Account not Found");
        throw error
      }
      if (withdraw > Number(account.balance)){
        const error = HandleError.run(400, "You can't withdraw a value biggest then your balance");
        throw error
      }
      if (withdraw > Number(account.withdrawLimit)){
        const error = HandleError.run(400, "You can't withdraw a value biggest then your whitdraw limit");
        throw error
      }

      await CreateTransaction.run({accountId: account.dataValues.id, value: withdraw * -1})

      var accountBalanceUpdated= {...account.dataValues}
      accountBalanceUpdated.balance= FormatNumber(Number(accountBalanceUpdated.balance) - withdraw)

      var accountUpdated = await Account.updateAccount({ accountOld: account,accountNew: accountBalanceUpdated });
      delete accountUpdated.dataValues.PersonId
      delete accountUpdated.dataValues.person_id
      return (accountUpdated);
    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to whitdraw";
      throw HandleError.run(err.status, err.message)
    }

  }
}
export default new WithdrawAccountService();