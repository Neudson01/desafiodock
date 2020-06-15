import Person from '../../repositories/PersonRepository'
import HandleError from '../../utils/HandleErrors'


class UpdatePersonService {
  async run(request, idPerson) {
    try {
      const personExists = await Person.getPerson({id: idPerson})
      if(!personExists){
        const error = HandleError.run(404, "Person not Found");
        throw error
      }

      if(request.cpf && (personExists.dataValues.cpf != request.cpf)){
        const cpfExists = await Person.getPerson({cpf: request.cpf})
        if(cpfExists){
          const error = HandleError.run(400, "Cpf in use");
          throw error
        }
      }
      const person = await Person.updatePerson ({personOld: personExists, personNew: request})
      return (person)

    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to save Person";
      throw HandleError.run(err.status, err.message)
    }
  }
}
export default new UpdatePersonService();