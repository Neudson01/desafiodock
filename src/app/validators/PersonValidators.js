import * as Yup from "yup";
import testCpf from '../utils/TestCpf'
class PersonValidator {
  async storeValidator(req, res, next) {
    try {
      const schema = Yup.object().shape({
        name: Yup.string().required(),
        cpf: Yup.string().required(),
        birthDate: Yup.date().required()
      });
      // const validate = 
      await schema.validate(req.body,  {abortEarly: false})
      // if(!validate){
      //   throw new Error()
      // }
      if(!testCpf(req.body.cpf)){
        return res.status(400).json({ error: "Validation fails", messages :"Cpf Invalid" });
      }
      return next()
    } catch (error) {
      return res.status(400).json({ error: "Validation fails",messages: error.inner[0].errors});
    }
  }

  async updateValidator(req, res, next) {
    try {
      const schema = Yup.object().shape({
        name: Yup.string(),
        cpf: Yup.string(),
        birthDate: Yup.date()
      });
       await schema.validate(req.body, {abortEarly: false})
      
      if (!req.params.idPerson) {
        return res.status(400).json({ error: "Id is required" });
      }
      if(req.body.cpf && (!testCpf(req.body.cpf))){
        return res.status(400).json({ error: "Validation fails", messages :"Cpf Invalid" });
      }
      return next()
    } catch (error) {
      return res.status(400).json({ error: "Validation fails", messages: error.inner[0].errors });
    }
  }

  async idValidator(req, res, next) {
    try {
      if (!req.params.idPerson) {
        return res.status(400).json({ error: "Validation fails", messages : "Validation fails" });
      }
      return next()
    } catch (error) {
      return res.status(400).json({ error: "Validation fails", messages: error.inner });
    }
  }
}
export default new PersonValidator();