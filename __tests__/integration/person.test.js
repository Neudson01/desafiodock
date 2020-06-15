const request = require('supertest')
const app = require ('../../src/app')
const truncate = require ('../utils/truncate')
//import Person from '../../src/app/repositories/PersonRepository'


describe("Person", ()=> {
  it("Should return a created person", async ()=>{
    beforeEach( async () => {
      await truncate ()
    })
    afterEach( async () => {
      await truncate ()
    })
    const response = await request(app)
    .post("/api/v1/persons")
    .send({
      name: "Neudson",
      cpf: "12345678909",
      birthDate: new Date()
    }) 
    expect(response.status).toBe(200)
  })

  it("Should return a list of created person", async ()=>{
    beforeEach( async () => {
      await truncate ()
    })
    afterEach( async () => {
      await truncate ()
    })
    const response = await request(app)
    .get("/api/v1/persons")
    expect(response.status).toBe(200)
  })

  it("Should return a person", async ()=>{
    beforeEach( async () => {
      await truncate ()
    })
    afterEach( async () => {
      await truncate ()
    })
    const response = await request(app)
    .post("/api/v1/persons")
    .send({
      name: "Neudson",
      cpf: "12345678909",
      birthDate: new Date()
    }) 

    const responseUpdated = await request(app)
    .get(`/api/v1/persons/${response.body.id}`)
    
    expect(responseUpdated.status).toBe(200)
  })  

  
  it("Should return a updated person", async ()=>{
    beforeEach( async () => {
      await truncate ()
    })
    afterEach( async () => {
      await truncate ()
    })
    const response = await request(app)
    .post("/api/v1/persons")
    .send({
      name: "Neudson",
      cpf: "12345678909",
      birthDate: new Date()
    }) 

    const responseUpdated = await request(app)
    .put(`/api/v1/persons/${response.body.id}`)
    .send({
      name: "Neudson atualizado",
      cpf: "12345678909",
      birthDate: new Date()
    })
    expect(responseUpdated.status).toBe(200)
  })

  it("Should return a error cpf in use", async ()=>{
    beforeEach( async () => {
      await truncate ()
    })
    afterEach( async () => {
      await truncate ()
    })
    const response = await request(app)
    .post("/api/v1/persons")
    .send({
      name: "Neudson",
      cpf: "12345678909",
      birthDate: new Date()
    }) 

    const responseUpdated = await request(app)
    .post(`/api/v1/persons/`)
    .send({
      name: "Neudson atualizado",
      cpf: "12345678909",
      birthDate: new Date()
    })
    expect(responseUpdated.status).toBe(400)
  })

})