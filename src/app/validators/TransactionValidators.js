class TransactionValidator {

  async idValidator(req, res, next) {
    try {
      if (!req.params.idAccount) {
        return res.status(400).json({ error: "Validation fails", messages:"idAccount is required" });
      }
      return next()
    } catch (error) {
      return res.status(400).json({ error: "Validation fails", messages: error.inner });
    }
  }
}
export default new TransactionValidator();