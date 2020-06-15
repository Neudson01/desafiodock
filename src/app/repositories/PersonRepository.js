import Person from "../models/Person";
import Account from "../models/Account";


import { Op } from 'sequelize';
class PersonRepository {

  async listPerson(pageSize, page, condition) {
    const persons = await Person.findAndCountAll({
      limit: pageSize,
      offset: (page - 1) * pageSize,
      order: ["name"]
    });
    return (persons);
  }

  async getPerson(condition) {
    const person = await Person.findOne({
      where: condition,
      include: [
        {
          model: Account,
          as: 'accounts',
        }
      ]
    });
    return person
  }

  async savePerson(PersonToSave) {
    const person = await Person.create(PersonToSave);
    return person;
  }

  async updatePerson({ personOld, personNew }) {
    await personOld.update(personNew)
    const person = await personOld.reload();
    return (person);
  }

  //  async deletePerson(id) {
  //   await Person.update({ active: false }, { where: { id } });
  //   return ({ message: "Person blocked successfully" });
  // }
}

export default new PersonRepository();

