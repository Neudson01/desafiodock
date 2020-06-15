import CreatePerson from '../services/person/CreatePerson'
import UpdatePerson from '../services/person/UpdatePerson'
import GetPerson from '../services/person/GetPerson'
import ListPerson from '../services/person/ListPerson'


class PersonController {
  async index(req, res) {
    try {
      const persons = await ListPerson.run(req.params.idPerson);
      return res.json(persons);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }
  async indexOne(req, res) {
    try {
      const person = await GetPerson.run(req.params.idPerson);
      return res.json(person);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }

  async store(req, res) {
    try {
      const person = await CreatePerson.run(req.body)
      return res.json(person);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }

  async update(req, res) {
    try {
      const personUpdated = await UpdatePerson.run(req.body, req.params.idPerson);
      return res.json(personUpdated);
    } catch (err) {
      return res.status(err.status).json({ message: err.message })
    }
  }


  // async delete(req, res) {
  //   try {
  //     var person = await DeletePerson.run(req.params.idPerson);
  //     return res.status(200).json(person);
  //   } catch (err) {
  //     return res.status(err.status).json({ message: err.message })
  //   }
  // }
}

export default new PersonController();
