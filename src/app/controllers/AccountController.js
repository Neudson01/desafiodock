import GetBalance from '../services/account/GetBalance'
import GetAccount from '../services/account/GetAccount'
import CreateAccount from '../services/account/CreateAccount'
import DeposityAccount from '../services/account/DeposityAccount'
import WithdrawAccount from '../services/account/WithdrawAccount'
import DeleteAccount from '../services/account/DeleteAccount'

class AccountController {
  // async index(req, res) {
  //   try {
  //     const accounts = await ListAccount.run(req.query.pageSize, req.query.page);
  //     return res.json(accounts);
  //   } catch (err) {
  //     return res.status(err.status).json({ message: err.message })
  //   }
  // }

  async indexOne(req, res) {
    try {
      const persons = await GetAccount.run(req.params.idAccount);
      return res.json(persons);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }

  async balance(req, res) {
    try {
      const balance = await GetBalance.run(req.params.idAccount);
      return res.json(balance);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }

  async store(req, res) {
    try {
      const account = await CreateAccount.run(req.body)
      return res.json(account);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }

  async deposity(req, res) {
    try {
      const accountUpdated = await DeposityAccount.run(req.body, req.params.idAccount);
      return res.json(accountUpdated);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }

  async withdraw(req, res) {
    try {
      const accountUpdated = await WithdrawAccount.run(req.body, req.params.idAccount);
      return res.json(accountUpdated);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }

  async delete(req, res) {
    try {
      var account = await DeleteAccount.run(req.params.idAccount);
      return res.status(200).json(account);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }
}

export default new AccountController();
