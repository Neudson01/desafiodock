import * as Yup from "yup";

class AccountValidator {
  async storeValidator(req, res, next) {
    try {
      const schema = Yup.object().shape({
        personId: Yup.string().required(),
        withdrawLimit: Yup.number().required(),
        accountType: Yup.number().required(),
        balance: Yup.number().required()
      });
      await schema.validate(req.body, {abortEarly: false})

      if(typeof req.body.balance != 'number'){
        return res.status(400).json({ error: "Validation fails", messages: "balance must be a number" });
      }
      if(typeof req.body.withdrawLimit != 'number'){
        return res.status(400).json({ error: "Validation fails", messages:"whitdrawLimit must be a number" });
      }
      if(typeof req.body.accountType != 'number'){
        return res.status(400).json({error: "Validation fails", messages: "accountType must be a number" });
      }
      return next()
    } catch (error) {
      console.log(error)
      return res.status(400).json({ error: "Validation fails", messages: error.inner[0].errors });
    }
  }

  async updateValidator(req, res, next) {
    try {
      const schema = Yup.object().shape({
        balance: Yup.number(),
        withdrawLimit: Yup.number(),
        accountType: Yup.number()
      });
      
      await schema.validate(req.body, {abortEarly: false})
      if (!req.params.idAccount) {
        return res.status(400).json({ error: "Validation fails", messages : "Account id is required" });
      }
      return next()
    } catch (error) {
      return res.status(400).json({ error: "Validation fails", messages: error.inner[0].errors });
    }
  }

  async deposityValidator(req, res, next) {
    try {
      if (!req.body.deposity) {
        return res.status(400).json({ error: "Validation fails", messages :"deposity is required" });
      }
      if(typeof req.body.deposity != 'number'){
        return res.status(400).json({ error: "Validation fails", messages :"deposity must be a number" });
      }
      if (!req.params.idAccount) {
        return res.status(400).json({ error: "Validation fails", messages : "Account id is required" });
      }
      return next()
    } catch (error) {
      console.error(error)
      return res.status(400).json({error: "Validation fails", messages: error.inner[0].errors });
    }
  }

  async whitdrawValidator(req, res, next) {
    try {
      if (!req.body.withdraw) {
        return res.status(400).json({ error: "Validation fails", messages : "withdraw is required" });
      }
      if(typeof req.body.withdraw != 'number'){
        return res.status(400).json({ error: "Validation fails", messages : "whitdraw must be a number" });
      }
      if (!req.params.idAccount) {
        return res.status(400).json({ error: "Validation fails", messages : "Account id is required" });
      }
      return next()
    } catch (error) {
      console.error(error)
      return res.status(400).json({ error: "Validation fails", messages: error.inner[0].errors });
    }
  }

  async idValidator(req, res, next) {
    try {
      if (!req.params.idAccount) {
        return res.status(400).json({ error: "Validation fails", messages : "Account id is required" });
      }
      return next()
    } catch (error) {
      return res.status(400).json({ error: "Validation fails", messages: error.inner });
    }
  }
}
export default new AccountValidator();