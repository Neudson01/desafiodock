import Person from '../../repositories/PersonRepository'
import HandleError from '../../utils/HandleErrors'

class GetPersonService {
  async run(request) {
    try {
      const person = await Person.getPerson({id: request});
      if (!person) {
        const error = HandleError.run(404, "Person not Found");
        throw error
      }
    return person
    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to get person balance";
      throw HandleError.run(err.status, err.message)
    }
  }
}
export default new GetPersonService();