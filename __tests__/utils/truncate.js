import Person from '../../src/app/models/Person'
import Account from '../../src/app/models/Account'
import Transaction from '../../src/app/models/Transaction'

module.exports = async () =>{
  await Transaction.sequelize.query(`delete from transactions where id is not null`)
  await Account.sequelize.query(`delete from accounts where id is not null`)
  await Person.sequelize.query(`delete from persons where id is not null`)
}