const request = require('supertest')
const app = require ('../../src/app')
const truncate = require ('../utils/truncate')
//import Person from '../../src/app/repositories/PersonRepository'


describe("Account", ()=> {
  it("Should return a created account", async ()=>{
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
      birthDate: new Date(),
    })
    const response = await request(app)
    .post("/api/v1/accounts")
    .send({
      personId: `${person.body.id}`,
      withdrawLimit:1200,
      accountType:1,
      balance: 0
      }) 
    expect(response.status).toBe(200)
  })

  it("Should block an account", async ()=>{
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
      birthDate: new Date(),
    })
    const account = await request(app)
    .post("/api/v1/accounts")
    .send({
      personId: `${person.body.id}`,
      withdrawLimit:1200,
      accountType:1,
      balance: 0
      }) 
      const response = await request(app)
    .delete(`/api/v1/accounts/${account.body.id}`)
    
    expect(response.status).toBe(200)
  })

  it("Should cant perform a transaction whit an account blocked", async ()=>{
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
      birthDate: new Date(),
    })
    const account = await request(app)
    .post("/api/v1/accounts")
    .send({
      personId: `${person.body.id}`,
      withdrawLimit:1200,
      accountType:1,
      balance: 0
      }) 
      const block = await request(app)
    .delete(`/api/v1/accounts/${account.body.id}`)
    
    const response = await request(app)
    .post(`/api/v1/accounts/deposity/${account.body.id}`)
    .send({
      deposity: 2000  
    }) 
    expect(response.status).toBe(400)
  })

  it("Should return a acount with new balance ", async ()=>{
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
      balance: 0
      }) 
      const response = await request(app)
    .post(`/api/v1/accounts/deposity/${account.body.id}`)
    .send({
      deposity: 2000  
    }) 
    expect(response.status).toBe(200)
  })

  

  it("Should return a error: You can't withdraw a value biggest then your whitdraw limit", async ()=>{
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
      balance: 2000
      }) 
      
    const response = await request(app)
    .post(`/api/v1/accounts/whitdraw/${account.body.id}`)
    .send({
      withdraw: 2000  
    }) 
    expect(response.status).toBe(400)
  })

  it("Should return a error: You can't withdraw a value biggest then your balance", async ()=>{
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
      
    const response = await request(app)
    .post(`/api/v1/accounts/whitdraw/${account.body.id}`)
    .send({
      withdraw: 900  
    }) 
    expect(response.status).toBe(400)
  })
  it("Should return the account balance", async ()=>{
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
      balance: 2000
      }) 
    const response = await request(app)
    .get(`/api/v1/accounts/balance/${account.body.id}`)
    expect(response.status).toBe(200)
  })

})