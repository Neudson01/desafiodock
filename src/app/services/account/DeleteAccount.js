import Account from "../../repositories/AccountRepository";
import HandleError from '../../utils/HandleErrors'

class DeleteAccountService {
  async run(request) {
    try {
      var message = await Account.deleteAccount({id: request});
      return (message);
    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to delete Account";
      throw HandleError.run(err.status, err.message)
    }
  }
}
export default new DeleteAccountService();