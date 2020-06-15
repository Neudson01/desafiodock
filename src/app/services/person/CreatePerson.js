import Person from '../../repositories/PersonRepository'
import HandleError from '../../utils/HandleErrors'


class CreatePersonService {
  async run(request) {
    try {
      const personExists = await Person.getPerson({cpf: request.cpf})
      if(personExists){
        const error = HandleError.run(400, "Cpf in use");
        throw error
      }
      const person = await Person.savePerson (request)
      return (person)

    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to save Person";
      throw HandleError.run(err.status, err.message)
    }
  }
}
export default new CreatePersonService();