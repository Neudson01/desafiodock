const request = require('supertest')
const app = require ('../../src/app')
const truncate = require ('../utils/truncate')
//import Person from '../../src/app/repositories/PersonRepository'


describe("Transaction", ()=> {
  it("Should return a list of transactions ", async ()=>{
    beforeEach( async () => {
      await truncate ()
    })
    afterEach( async () => {
      await truncate ()
    })
    const person = await request(app)
    .post("/api/v1/persons")
    .send({
      name: "Neudson",
      cpf: "12345678909",
      birthDate: new Date()
    })
    const account = await request(app)
    .post("/api/v1/accounts")
    .send({
      personId: `${person.body.id}`,
      withdrawLimit:1200,
      accountType:1,
      balance: 800
      }) 
    const withdraw = await request(app)
    .post(`/api/v1/accounts/whitdraw/${account.body.id}`)
    .send({
      withdraw: 700  
    }) 

    const transactions = await request(app)
    .get(`/api/v1/transactions/account/${account.body.id}`)

    const qtTransactions = transactions.body.count
    expect(qtTransactions).toBe(2)
  })
})