import Person from '../../repositories/PersonRepository'
import HandleError from '../../utils/HandleErrors'

class ListPersonsService {
  async run(pageSize, page ) {
    try {
      var condition = {}
      page = page || 1
      pageSize = pageSize || 10
      const persons = await Person.listPerson(pageSize, page)

      return (persons)
    } catch (err) {
      console.error(err)
      err.message ? err.message = err.message : err.message = "Problem to list Person"
      throw HandleError.run(err.status, err.message)
    }
  }
}
export default new ListPersonsService();